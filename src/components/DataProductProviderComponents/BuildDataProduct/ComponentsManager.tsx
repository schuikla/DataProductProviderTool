import { useState, useEffect } from "react";
import { generateEmptyDP, type DataProduct, type DataProductVersion } from "../../../types/DataProductType";
import { ComponentsForm } from "./ComponentsForm";
import { useAuth } from "../../../contexts/AuthContext";
import { useAlert } from "../../../contexts/AlertProvider";
import { Banner } from "../../Banner";

export const LAST_SELECTED_DP = '@dp-management-platform:last_selected_dp';
export const LAST_SELECTED_VER = '@dp-management-platform:last_selected_ver';
const API_URL = import.meta.env.VITE_API_URL;

export function ComponentsManager() {
    const { user } = useAuth();
    const { showAlert } = useAlert();
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [selectedDpId, setSelectedDpId] = useState<string>("");
    const [selectedVersionNum, setSelectedVersionNum] = useState<string>("");
    const [draftImplementation, setDraftImplementation] = useState<DataProductVersion['implementation'] | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const lastDp = sessionStorage.getItem(LAST_SELECTED_DP);
        let lastVer = sessionStorage.getItem(LAST_SELECTED_VER);

        if (lastVer === "global") {
            lastVer = null;
        }

        const fetchInitialData = async () => {
            try {
                const res = await fetch(`${API_URL}/dataProducts`);
                let allData: DataProduct[] = await res.json();

                let data = allData.filter(dp => {
                    const isOwner = dp.owner === user?.username;
                    const isContact = dp.contacts?.some(contact => contact.name === user?.username);

                    return isOwner || isContact;
                });

                if (data.length === 0) {
                    const initialDP = generateEmptyDP(1, user?.username || "Unknown User");
                    const postRes = await fetch(`${API_URL}/dataProducts`, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(initialDP)
                    });
                    const savedDP = await postRes.json();
                    data = [savedDP];
                }

                setDatabase(data);
                setSelectedDpId(lastDp && data.find(d => d.id === lastDp) ? lastDp : data[0].id);
                setSelectedVersionNum(lastVer || data[0].versions[0].versionNumber);
                setIsLoading(false);
            } catch (error) {
                console.error("Failed to fetch Data Products:", error);
                setIsLoading(false);
            }
        };

        fetchInitialData();
    }, []);

    useEffect(() => {
        if (database.length === 0 || !selectedDpId) return;

        const activeDP = database.find(dp => dp.id === selectedDpId);
        if (activeDP) {
            const safeVersionNum = selectedVersionNum === "global" ? activeDP.versions[0].versionNumber : selectedVersionNum;
            const activeVersion = activeDP.versions.find(v => v.versionNumber === safeVersionNum) || activeDP.versions[0];

            setDraftImplementation(JSON.parse(JSON.stringify(activeVersion.implementation)));

            sessionStorage.setItem(LAST_SELECTED_DP, activeDP.id);
            sessionStorage.setItem(LAST_SELECTED_VER, activeVersion.versionNumber);

            if (selectedVersionNum !== activeVersion.versionNumber) {
                setSelectedVersionNum(activeVersion.versionNumber);
            }
        }
    }, [selectedDpId, selectedVersionNum, database]);

    const handleCreateNewDP = async () => {
        const newDP = generateEmptyDP(database.length + 1, user?.username || "Unknown User");
        try {
            const res = await fetch(`${API_URL}/dataProducts`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newDP)
            });
            const savedDP = await res.json();

            setDatabase([...database, savedDP]);
            setSelectedDpId(savedDP.id);
        } catch (error) {
            console.error("Failed to create DP:", error);
        }
    };

    const handleCreateNewVersion = async () => {
        const dpToUpdate = database.find(dp => dp.id === selectedDpId);
        if (!dpToUpdate) return;

        const currentVersions = dpToUpdate.versions.map(v => parseInt(v.versionNumber) || 0);
        const maxVersion = Math.max(...currentVersions, 0);
        const newVersionNumber = String(maxVersion + 1);

        const newVersion: DataProductVersion = {
            versionNumber: newVersionNumber,
            metadata: {
                versionDescription: "",
                source: "", dataModel: "", estimatedEOL: "", slas: [], regulations: [], endpoints: []
            },
            implementation: { transformationsFile: [], accessModesFile: [], complianceCheckedBy: null },
            deployment: { requestStatus: "Not created", requestMessage: "", isPublished: false, hasUnpublishedChanges: false }
        };

        const updatedDP = { ...dpToUpdate, versions: [...dpToUpdate.versions, newVersion] };

        try {
            const res = await fetch(`${API_URL}/dataProducts/${selectedDpId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedDP)
            });
            const savedDP = await res.json();

            setDatabase(database.map(dp => dp.id === savedDP.id ? savedDP : dp));
            setSelectedVersionNum(newVersionNumber);
        } catch (error) {
            console.error("Failed to create new version:", error);
        }
    };

    const handleSave = async () => {
        if (!draftImplementation) return;

        const dpToUpdate = database.find(dp => dp.id === selectedDpId);
        if (!dpToUpdate) return;

        const updatedVersions = dpToUpdate.versions.map(v => {
            if (v.versionNumber !== selectedVersionNum) return v;

            return {
                ...v,
                implementation: draftImplementation,
                deployment: {
                    ...v.deployment,
                    hasUnpublishedChanges: true,
                    ...(v.deployment.isPublished ? {
                        requestStatus: "Not created",
                        requestMessage: ""
                    } : {})
                }
            };
        });
        const updatedDP = { ...dpToUpdate, versions: updatedVersions };

        try {
            const res = await fetch(`${API_URL}/dataProducts/${selectedDpId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedDP)
            });
            const savedDP = await res.json();

            setDatabase(database.map(dp => dp.id === savedDP.id ? savedDP : dp));
            showAlert("Components saved successfully!", "success");
        } catch (error) {
            console.error("Failed to save components:", error);
            showAlert("Failed to save components.", "error");
        }
    };

    if (isLoading) return <div className="p-8 text-slate-500">Loading initial state...</div>;

    const activeDP = database.find(dp => dp.id === selectedDpId);

    return (
        <div className="flex-1 overflow-y-auto max-w-6xl">
            <div className="flex items-start gap-8 mb-8 border-b border-slate-200 pb-6">
                <div className="flex flex-col gap-4">
                    <Banner>
                        This section describes the steps you go through when implementing the components for your data product. Use the dropdowns below to select an existing Data Product and version, or create new ones to get started. A new version is going to require a new approval before deployment is allowed. Save your progress using the button at the bottom.
                    </Banner>
                    <div className="flex items-center gap-4">
                        <select
                            value={selectedDpId}
                            onChange={(e) => setSelectedDpId(e.target.value)}
                            className="bg-white truncate pr-8 border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3.5 py-2 shadow-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 w-64 transition-all"
                        >
                            {database
                                .filter(dp => dp.versions.some(v => v.deployment.requestStatus !== 'Discontinuated'))
                                .map(dp => (
                                    <option key={dp.id} value={dp.id}>{dp.name || dp.id}</option>
                                ))}
                        </select>
                        <button onClick={handleCreateNewDP} className="bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors shadow-sm">
                            New Data Product
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <select
                            value={selectedVersionNum}
                            onChange={(e) => setSelectedVersionNum(e.target.value)}
                            className="bg-white truncate pr-8 border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3.5 py-2 shadow-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 w-64 transition-all"
                        >
                            {activeDP?.versions
                                .filter(v => v.deployment.requestStatus !== 'Discontinuated')
                                .map(v => (
                                    <option key={v.versionNumber} value={v.versionNumber}>Version {v.versionNumber}</option>
                                ))}
                        </select>
                        <button onClick={handleCreateNewVersion} className="bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold py-2 px-4 rounded-lg transition-colors shadow-sm">
                            New Version
                        </button>
                    </div>
                </div>
            </div>

            {draftImplementation ? (
                <ComponentsForm
                    data={draftImplementation}
                    onChange={setDraftImplementation}
                    onSave={handleSave}
                    currentUsername={user!.username}
                />
            ) : (
                <div className="text-slate-500">Loading components data...</div>
            )}
        </div>
    );
}