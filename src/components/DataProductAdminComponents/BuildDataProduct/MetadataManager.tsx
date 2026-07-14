import { useState, useEffect } from "react";
import { generateEmptyDP, type DataProduct, type DataProductVersion } from "../../../types/DataProductType";
import { LAST_SELECTED_DP, LAST_SELECTED_VER, API_URL } from "./ComponentsManager";
import { GlobalMetadataForm, VersionMetadataForm } from "./MetadataForm";

export function MetadataManager() {
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [selectedDpId, setSelectedDpId] = useState<string>("");
    const [selectedVersionNum, setSelectedVersionNum] = useState<string>("global");

    const [draftGlobalData, setDraftGlobalData] = useState<Omit<DataProduct, 'versions'> | null>(null);
    const [draftVersionMetadata, setDraftVersionMetadata] = useState<DataProductVersion['metadata'] | null>(null);

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {

        const fetchInitialData = async () => {
            try {
                const res = await fetch(API_URL);
                let data: DataProduct[] = await res.json();

                if (data.length === 0) {
                    const initialDP = generateEmptyDP(1);
                    const postRes = await fetch(API_URL, {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(initialDP)
                    });
                    data = [await postRes.json()];
                }

                setDatabase(data);

                const lastDp = sessionStorage.getItem(LAST_SELECTED_DP);
                const lastVer = sessionStorage.getItem(LAST_SELECTED_VER);

                setSelectedDpId(lastDp && data.find(d => d.id === lastDp) ? lastDp : data[0].id);
                setSelectedVersionNum(lastVer || "global");
                setIsLoading(false);
            } catch (error) {
                console.error(error);
                setIsLoading(false);
            }
        };
        fetchInitialData();
    }, []);

    useEffect(() => {
        if (database.length === 0 || !selectedDpId) return;

        const activeDP = database.find(dp => dp.id === selectedDpId);
        if (activeDP) {
            sessionStorage.setItem(LAST_SELECTED_DP, activeDP.id);
            sessionStorage.setItem(LAST_SELECTED_VER, selectedVersionNum);

            if (selectedVersionNum === "global") {
                const { versions, ...globalData } = activeDP;
                setDraftGlobalData(JSON.parse(JSON.stringify(globalData)));
            } else {
                const activeVersion = activeDP.versions.find(v => v.versionNumber === selectedVersionNum);
                if (activeVersion) {
                    setDraftVersionMetadata(JSON.parse(JSON.stringify(activeVersion.metadata)));
                }
            }
        }
    }, [selectedDpId, selectedVersionNum, database]);

    const handleSaveGlobal = async () => {
    if (!draftGlobalData) return;
    const dpToUpdate = database.find(dp => dp.id === selectedDpId);
    if (!dpToUpdate) return;

    let updatedDP = { ...dpToUpdate, ...draftGlobalData };

    const activeVersion = updatedDP.versions[0];
    if (activeVersion.deployment.isPublished) {
        updatedDP.versions[0] = {
            ...activeVersion,
            deployment: {
                ...activeVersion.deployment,
                hasUnpublishedChanges: true 
            }
        };
    }

    try {
        const res = await fetch(`${API_URL}/${selectedDpId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updatedDP)
        });
        const savedDP = await res.json();
        setDatabase(database.map(dp => dp.id === savedDP.id ? savedDP : dp));
        
        alert("Draft saved successfully! You can request to publish these changes in the Deployment tab.");
    } catch (error) {
        console.error("Failed to save draft:", error);
    }
};

    const handleSaveVersion = async () => {
        if (!draftVersionMetadata) return;
        const dpToUpdate = database.find(dp => dp.id === selectedDpId);
        if (!dpToUpdate) return;

        const updatedVersions = dpToUpdate.versions.map(v =>
            v.versionNumber === selectedVersionNum ? { ...v, metadata: draftVersionMetadata } : v
        );
        const updatedDP = { ...dpToUpdate, versions: updatedVersions };
        await saveToApi(updatedDP);
    };

    const saveToApi = async (updatedDP: DataProduct) => {
        try {
            const res = await fetch(`${API_URL}/${selectedDpId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedDP)
            });
            const savedDP = await res.json();

            setDatabase(database.map(dp => dp.id === savedDP.id ? savedDP : dp));
            alert("Saved successfully!");
        } catch (error) {
            console.error("Failed to save:", error);
        }
    }

    if (isLoading) return <div className="p-8 text-slate-400">Loading initial state...</div>;

    const activeDP = database.find(dp => dp.id === selectedDpId);

    return (
        <div className="flex-1 overflow-y-auto">
            <div className="flex items-start gap-8 mb-8 border-b border-slate-800 pb-6">

                <div className="flex flex-col gap-4">
                    <select
                        value={selectedDpId}
                        onChange={(e) => {
                            setSelectedDpId(e.target.value);
                            setSelectedVersionNum("global");
                        }}
                        className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-2"
                    >
                        {database.map(dp => <option key={dp.id} value={dp.id}>{dp.name || dp.id}</option>)}
                    </select>

                    <select
                        value={selectedVersionNum}
                        onChange={(e) => setSelectedVersionNum(e.target.value)}
                        className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-2"
                    >
                        <option value="global">Global Settings (All Versions)</option>
                        {activeDP?.versions.map(v => (
                            <option key={v.versionNumber} value={v.versionNumber}>
                                Version {v.versionNumber}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {selectedVersionNum === "global" && draftGlobalData ? (
                <GlobalMetadataForm
                    data={draftGlobalData}
                    onChange={setDraftGlobalData}
                    onSave={handleSaveGlobal}
                />
            ) : selectedVersionNum !== "global" && draftVersionMetadata ? (
                <VersionMetadataForm
                    data={draftVersionMetadata}
                    onChange={setDraftVersionMetadata}
                    onSave={handleSaveVersion}
                />
            ) : (
                <div className="text-slate-400">Loading data...</div>
            )}
        </div>
    );
}