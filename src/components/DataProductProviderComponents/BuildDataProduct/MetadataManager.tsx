import { useState, useEffect } from "react";
import { generateEmptyDP, type DataProduct, type DataProductVersion } from "../../../types/DataProductType";
import { GlobalMetadataForm, VersionMetadataForm } from "./MetadataForm";
import { useAlert } from "../../../contexts/AlertProvider";
import { useAuth } from "../../../contexts/AuthContext";
import { Banner } from "../../Banner";

export const LAST_SELECTED_DP = '@dp-management-platform:last_selected_dp';
export const LAST_SELECTED_VER = '@dp-management-platform:last_selected_ver';
const API_URL = import.meta.env.VITE_API_URL;


export function MetadataManager({ initialDpFilter }: { initialDpFilter?: string | null }) {
    const { user } = useAuth();
    const { showAlert } = useAlert();
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [selectedDpId, setSelectedDpId] = useState<string>("");
    const [selectedVersionNum, setSelectedVersionNum] = useState<string>("");
    const [isPublished, setIsPublished] = useState<boolean>(false);

    const [draftGlobal, setDraftGlobal] = useState<Omit<DataProduct, 'versions'> | null>(null);
    const [draftVersion, setDraftVersion] = useState<DataProductVersion['metadata'] | null>(null);
    const [versionToCopy, setVersionToCopy] = useState<string>("");

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const lastDp = sessionStorage.getItem(LAST_SELECTED_DP);
        let lastVer = sessionStorage.getItem(LAST_SELECTED_VER);

        if (lastVer === "global" || lastVer === "all") lastVer = null;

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
        if (initialDpFilter && database.length > 0) {
            const targetDp = database.find(dp => dp.name === initialDpFilter || dp.id === initialDpFilter);
            if (targetDp) {
                setSelectedDpId(targetDp.id);
            }
        }
    }, [initialDpFilter, database]);

    useEffect(() => {
        if (database.length === 0 || !selectedDpId) return;

        const activeDP = database.find(dp => dp.id === selectedDpId);
        if (activeDP) {
            const activeVersion = activeDP.versions.find(v => v.versionNumber === selectedVersionNum) || activeDP.versions[0];

            const { versions, ...globalData } = activeDP;
            setDraftGlobal(JSON.parse(JSON.stringify(globalData)));
            setDraftVersion(JSON.parse(JSON.stringify(activeVersion.metadata)));
            setIsPublished(activeDP?.versions.some(v => v.deployment?.isPublished) ?? false);

            sessionStorage.setItem(LAST_SELECTED_DP, activeDP.id);
            sessionStorage.setItem(LAST_SELECTED_VER, activeVersion.versionNumber);

            if (selectedVersionNum !== activeVersion.versionNumber) {
                setSelectedVersionNum(activeVersion.versionNumber);
            }

            if (!versionToCopy || !activeDP.versions.find(v => v.versionNumber === versionToCopy)) {
                setVersionToCopy(activeDP.versions[0].versionNumber);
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
            console.error("Failed to create data product:", error);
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
            metadata: { versionDescription: "", source: "", dataModel: "", estimatedEOL: "", slas: [], regulations: [], endpoints: [] },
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

    const handleCopyMetadata = () => {
        const dp = database.find(dp => dp.id === selectedDpId);
        if (!dp || !versionToCopy) return;

        const sourceVersion = dp.versions.find(v => v.versionNumber === versionToCopy);
        if (sourceVersion) {
            setDraftVersion(JSON.parse(JSON.stringify(sourceVersion.metadata)));
            showAlert(`Metadata copied from Version ${versionToCopy}! Don't forget to save.`, "info");
        }
    };

    const handleSaveGlobal = async () => {
        if (!draftGlobal) return;
        const dpToUpdate = database.find(dp => dp.id === selectedDpId);
        if (!dpToUpdate) return;

        const updatedVersions = dpToUpdate.versions.map(v => {
            if (v.versionNumber !== selectedVersionNum) return v;

            return {
                ...v,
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

        const updatedDP = { ...draftGlobal, versions: updatedVersions };

        try {
            const res = await fetch(`${API_URL}/dataProducts/${selectedDpId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedDP)
            });
            const savedDP = await res.json();
            setDatabase(database.map(dp => dp.id === savedDP.id ? savedDP : dp));
            showAlert("Global Metadata saved! Don't forget to update the Data Shop Entry in Deployment.", "success");
        } catch (error) {
            console.error("Failed to save global metadata:", error);
            showAlert("Failed to save global metadata.", "error");
        }
    };

    const handleSaveVersion = async () => {
        if (!draftVersion) return;
        const dpToUpdate = database.find(dp => dp.id === selectedDpId);
        if (!dpToUpdate) return;

        const updatedVersions = dpToUpdate.versions.map(v => {
            if (v.versionNumber !== selectedVersionNum) return v;

            return {
                ...v,
                metadata: draftVersion,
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
            showAlert("Version Metadata saved! Don't forget to update the Data Shop Entry in Deployment.", "success");
        } catch (error) {
            console.error("Failed to save version metadata:", error);
            showAlert("Failed to save version metadata.", "error");
        }
    };

    if (isLoading) return <div className="p-8 text-slate-500">Loading metadata...</div>;

    const activeDP = database.find(dp => dp.id === selectedDpId);

    return (
        <div className="flex-1 overflow-y-auto max-w-6xl">

            <Banner type="warning">In this section, you assemble all the metadata needed for the data shop entry and data contract of your data product. Save your progress using the buttons at the bottom of each section.</Banner>
            <Banner>
                Scroll down to the Version Metadata section to manage details that apply only to a specific release. You can select an existing version from the dropdown or create a new one. Please note: if your Data Product is already published, saving any changes—whether to the Global Details or a specific version—will require you to submit an update approval request in the Deployment tab before the changes go live in the Data Shop.
                Start by selecting an existing Data Product from the top dropdown, or click 'New Data Product' to create a blank one. In the Global Data Product Details section, you define the core identity of your product, including its name, domain, and team members.
            </Banner>
            <div className="flex items-center gap-4 mb-8">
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
                <button onClick={handleCreateNewDP} className="bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors">
                    New Data Product
                </button>
            </div>

            {draftGlobal && (
                <div className="mb-12">
                    <GlobalMetadataForm
                        data={draftGlobal}
                        isPublished={isPublished}
                        onChange={setDraftGlobal}
                        onSave={handleSaveGlobal}
                    />
                </div>
            )}

            <hr className="border-slate-200 mb-8" />

            <div className="flex items-center gap-4 mb-8 flex-wrap">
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
                <button onClick={handleCreateNewVersion} className="bg-purple-700 hover:bg-purple-800 text-white text-sm font-semibold py-2 px-4 rounded-lg shadow-sm transition-colors">
                    New Version
                </button>

                {activeDP && activeDP.versions.length > 0 && (
                    <div className="flex items-center gap-3 ml-auto pl-4">
                        <button
                            onClick={handleCopyMetadata}
                            className="bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-semibold py-2 px-4 rounded-lg transition-colors shadow-sm"
                        >
                            Copy metadata
                        </button>
                        <span className="text-sm font-medium text-slate-600">from:</span>
                        <select
                            value={versionToCopy}
                            onChange={(e) => setVersionToCopy(e.target.value)}
                            className="bg-white truncate pr-8 border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3.5 py-2 shadow-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 w-32 transition-all"
                        >
                            {activeDP.versions
                                .filter(v => v.deployment.requestStatus !== 'Discontinuated')
                                .map(v => (
                                    <option key={v.versionNumber} value={v.versionNumber}>Version {v.versionNumber}</option>
                                ))}
                        </select>
                    </div>
                )}
            </div>

            {draftVersion ? (
                <div className="pb-8">
                    <VersionMetadataForm
                        data={draftVersion}
                        onChange={setDraftVersion}
                        onSave={handleSaveVersion}
                    />
                </div>
            ) : (
                <div className="text-slate-500">Loading version metadata...</div>
            )}
        </div>
    );
}