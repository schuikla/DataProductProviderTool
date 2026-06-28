import { useState, useEffect } from "react";
import { generateEmptyDP, type DataProduct, type DataProductVersion } from "../../../types/DataProductType"; 
import { LAST_SELECTED_DP, LAST_SELECTED_VER, STORAGE_KEY } from "./ComponentsManager";
import { PublicationRequestModal } from "./PublicationRequestModal";
import { StatusBadge } from "../../StatusBadge";

export function DeploymentManager() {
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [selectedDpId, setSelectedDpId] = useState<string>("");
    const [selectedVersionNum, setSelectedVersionNum] = useState<string>("");
    
    const [isModalOpen, setIsModalOpen] = useState(false);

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

        setDatabase(initialData);
        setSelectedDpId(lastDp && initialData.find(d => d.id === lastDp) ? lastDp : initialData[0].id);
        setSelectedVersionNum(lastVer || initialData[0].versions[0].versionNumber);
    }, []);

    useEffect(() => {
        if (database.length === 0 || !selectedDpId) return;

        const activeDP = database.find(dp => dp.id === selectedDpId);
        if (activeDP) {
            const activeVersion = activeDP.versions.find(v => v.versionNumber === selectedVersionNum) || activeDP.versions[0];
            
            sessionStorage.setItem(LAST_SELECTED_DP, activeDP.id);
            sessionStorage.setItem(LAST_SELECTED_VER, activeVersion.versionNumber);

            if (!activeDP.versions.find(v => v.versionNumber === selectedVersionNum)) {
                setSelectedVersionNum(activeVersion.versionNumber);
            }
        }
    }, [selectedDpId, selectedVersionNum, database]);

    const activeDP = database.find(dp => dp.id === selectedDpId);
    const activeVersion = activeDP?.versions.find(v => v.versionNumber === selectedVersionNum);

    const updateDeploymentState = (updates: Partial<DataProductVersion['deployment']>) => {
        const updatedDatabase = database.map(dp => {
            if (dp.id !== selectedDpId) return dp;
            const updatedVersions = dp.versions.map(v => {
                if (v.versionNumber !== selectedVersionNum) return v;
                return { ...v, deployment: { ...v.deployment, ...updates } };
            });
            return { ...dp, versions: updatedVersions };
        });

        setDatabase(updatedDatabase);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedDatabase));
    };

    const handleModalSave = (message: string, isDraft: boolean) => {
        updateDeploymentState({
            requestMessage: message,
            requestStatus: isDraft ? "Draft" : "Pending"
        });
        setIsModalOpen(false);
        // add request na tabela de requests enviados
    };

    const handlePublish = () => {
        updateDeploymentState({ isPublished: true, hasUnpublishedChanges: false });
    };

    const handleUpdateEntry = () => {
        updateDeploymentState({ hasUnpublishedChanges: false });
    };

    if (database.length === 0 || !activeVersion || !activeDP) return <div className="p-8 text-slate-400">Loading...</div>;

    const m = activeVersion.metadata;
    const i = activeVersion.implementation;
    const isMetadataFilled = !!(m.id && m.name && m.domain && m.owner && m.source && m.dataModel && m.description && m.estimatedEOL);
    const isImplementationFilled = !!(i.transformationsFile?.length > 0 && i.accessModesFile?.length > 0 && i.complianceCheckedBy);
    const canCreateRequest = isMetadataFilled && isImplementationFilled;

    const canPublish = !activeVersion.deployment.isPublished;

    const canUpdate = activeVersion.deployment.isPublished && activeVersion.deployment.hasUnpublishedChanges;

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex items-start gap-8 mb-8 border-b border-slate-800 pb-6">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <select 
                            value={selectedDpId} 
                            onChange={(e) => setSelectedDpId(e.target.value)}
                            className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-2 outline-none focus:border-blue-500 w-64"
                        >
                            {database.map(dp => <option key={dp.id} value={dp.id}>{dp.name || dp.id}</option>)}
                        </select>
                    </div>
                    <div className="flex items-center gap-4">
                        <select 
                            value={selectedVersionNum}
                            onChange={(e) => setSelectedVersionNum(e.target.value)}
                            className="bg-slate-900 border border-slate-700 text-slate-200 text-sm rounded-md px-3 py-2 outline-none focus:border-blue-500 w-64"
                        >
                            {activeDP?.versions.map(v => <option key={v.versionNumber} value={v.versionNumber}>Version {v.versionNumber}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex flex-col max-w-4xl pt-4">
                
                <div className="mb-12">
                    <h3 className="text-2xl font-bold text-slate-100 mb-2">Request data product publication</h3>
                    <p className="text-sm text-slate-400 mb-6">Create a request to officially publish this Data Product version.</p>
                    
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        disabled={!canCreateRequest || (activeVersion.deployment.requestStatus === "Pending" || activeVersion.deployment.requestStatus === "Approved" || activeVersion.deployment.requestStatus === "Denied")}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-4"
                    >
                        Create Request
                    </button>
                    
                    {!canCreateRequest && (
                        <p className="text-xs text-rose-400 font-medium mb-4">
                            * Please fill out all required fields in Components and Metadata to unlock.
                        </p>
                    )}

                    <p className="text-sm text-slate-300 font-medium mt-2">
                        Request Status: <StatusBadge status={activeVersion.deployment.requestStatus} />
                    </p>
                </div>

                <div className="pt-8 border-t border-slate-800">
                    <h3 className="text-2xl font-bold text-slate-100 mb-2">Initiate data product publication</h3>
                    <p className="text-sm text-slate-400 mb-6">Manage the publication state of your Data Product in the Data Shop.</p>
                    
                    <div className="flex gap-4">
                        <button 
                            onClick={handlePublish}
                            disabled={!canPublish}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Publish Data Product to Data Shop
                        </button>
                        
                        <button 
                            onClick={handleUpdateEntry}
                            disabled={!canUpdate}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Update Data Shop Entry
                        </button>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <PublicationRequestModal 
                    dpName={activeDP.name}
                    dpOwner={activeVersion.metadata.owner}
                    initialMessage={activeVersion.deployment.requestMessage}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleModalSave}
                />
            )}
        </div>
    );
}