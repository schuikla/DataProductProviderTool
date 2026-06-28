import { useState, useEffect } from "react";
import { generateEmptyDP, type DataProduct, type DataProductVersion } from "../../../types/DataProductType"; 
import { LAST_SELECTED_DP, LAST_SELECTED_VER, STORAGE_KEY} from "./ComponentsManager";
import { MetadataForm } from "./MetadataForm";

export function MetadataManager() {
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [selectedDpId, setSelectedDpId] = useState<string>("");
    const [selectedVersionNum, setSelectedVersionNum] = useState<string>("");
    const [draftMetadata, setDraftMetadata] = useState<DataProductVersion['metadata'] | null>(null);

    useEffect(() => {
        const savedJSON = localStorage.getItem(STORAGE_KEY);
        const lastDp = sessionStorage.getItem(LAST_SELECTED_DP);
        const lastVer = sessionStorage.getItem(LAST_SELECTED_VER);
        let initialData: DataProduct[];

        if (savedJSON) {
            initialData = JSON.parse(savedJSON);
        } else {
            initialData = [generateEmptyDP(1)];
            localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
        }

        setSelectedDpId(lastDp && initialData.find(d => d.id === lastDp) ? lastDp : initialData[0].id);
        setSelectedVersionNum(lastVer || initialData[0].versions[0].versionNumber);
        setDatabase(initialData);
    }, []);

    useEffect(() => {
        if (database.length === 0 || !selectedDpId) return;

        const activeDP = database.find(dp => dp.id === selectedDpId);
        if (activeDP) {
            const activeVersion = activeDP.versions.find(v => v.versionNumber === selectedVersionNum) || activeDP.versions[0];
            
            setDraftMetadata(JSON.parse(JSON.stringify(activeVersion.metadata)));
            
            sessionStorage.setItem(LAST_SELECTED_DP, activeDP.id);
            sessionStorage.setItem(LAST_SELECTED_VER, activeVersion.versionNumber);

            if (!activeDP.versions.find(v => v.versionNumber === selectedVersionNum)) {
                setSelectedVersionNum(activeVersion.versionNumber);
            }
        }
    }, [selectedDpId, selectedVersionNum, database]);

    const handleCreateNewDP = () => {
        const newDP = generateEmptyDP(database.length + 1);
        const newDatabase = [...database, newDP];
        
        setDatabase(newDatabase);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newDatabase));
        
        setSelectedDpId(newDP.id); 
    };

    const handleSave = () => {
        if (!draftMetadata) return;

        const updatedDatabase = database.map(dp => {
            if (dp.id !== selectedDpId) return dp;

            const updatedVersions = dp.versions.map(v => {
                if (v.versionNumber !== selectedVersionNum) return v;
                return { ...v, metadata: draftMetadata };
            });

            return { ...dp, name: draftMetadata.name || dp.name, versions: updatedVersions };
        });

        setDatabase(updatedDatabase);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedDatabase));
        
        alert("Metadata saved successfully to local JSON storage!");
    };

    if (database.length === 0) return <div className="p-8 text-slate-400">Loading initial state...</div>;

    const activeDP = database.find(dp => dp.id === selectedDpId);

    return (
        <div className="flex-1 overflow-y-auto">
            <div className="flex items-start gap-8 mb-8 border-b border-slate-800 pb-6">
                
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <select 
                            value={selectedDpId} 
                            onChange={(e) => setSelectedDpId(e.target.value)}
                            className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-2 outline-none focus:border-blue-500 w-64"
                        >
                            {database.map(dp => (
                                <option key={dp.id} value={dp.id}>
                                    {dp.name || dp.id} 
                                </option>
                            ))}
                        </select>
                        <button 
                            onClick={handleCreateNewDP}
                            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2 px-4 rounded transition-colors"
                        >
                            New Data Product
                        </button>
                    </div>

                    <div className="flex items-center gap-4">
                        <select 
                            value={selectedVersionNum}
                            onChange={(e) => setSelectedVersionNum(e.target.value)}
                            className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-2 outline-none focus:border-blue-500 w-64"
                        >
                            {activeDP?.versions.map(v => (
                                <option key={v.versionNumber} value={v.versionNumber}>
                                    Version {v.versionNumber}
                                </option>
                            ))}
                        </select>
                        <button className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold py-2 px-4 rounded transition-colors">
                            New Version
                        </button>
                    </div>
                </div>
            </div>

            {draftMetadata ? (
                <MetadataForm 
                    data={draftMetadata} 
                    onChange={setDraftMetadata} 
                    onSave={handleSave} 
                />
            ) : (
                <div className="text-slate-400">Loading data product metadata...</div>
            )}
        </div>
    );
}