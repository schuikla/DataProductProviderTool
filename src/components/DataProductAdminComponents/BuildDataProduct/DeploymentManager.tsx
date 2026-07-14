import { useState, useEffect } from "react";
import { generateEmptyDP, type DataProduct, type DataProductVersion } from "../../../types/DataProductType";
import { LAST_SELECTED_DP, LAST_SELECTED_VER, API_URL } from "./ComponentsManager";
import { PublicationRequestModal } from "./PublicationRequestModal";
import { StatusBadge } from "../../StatusBadge";

export function DeploymentManager() {
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [selectedDpId, setSelectedDpId] = useState<string>("");
    const [selectedVersionNum, setSelectedVersionNum] = useState<string>("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const lastDp = sessionStorage.getItem(LAST_SELECTED_DP);
        const lastVer = sessionStorage.getItem(LAST_SELECTED_VER);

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
                setSelectedDpId(lastDp && data.find(d => d.id === lastDp) ? lastDp : data[0].id);
                setSelectedVersionNum(lastVer || data[0].versions[0].versionNumber);
                setIsLoading(false);
            } catch (error) {
                console.error("Failed to fetch Deployment Data:", error);
                setIsLoading(false);
            }
        };

        fetchInitialData();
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

    const updateDeploymentState = async (updates: Partial<DataProductVersion['deployment']>) => {
        const dpToUpdate = database.find(dp => dp.id === selectedDpId);
        if (!dpToUpdate) return;

        const updatedVersions = dpToUpdate.versions.map(v =>
            v.versionNumber === selectedVersionNum ? { ...v, deployment: { ...v.deployment, ...updates } } : v
        );
        const updatedDP = { ...dpToUpdate, versions: updatedVersions };

        try {
            const res = await fetch(`${API_URL}/${selectedDpId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedDP)
            });
            const savedDP = await res.json();
            setDatabase(database.map(dp => dp.id === savedDP.id ? savedDP : dp));
        } catch (error) {
            console.error("Failed to update deployment state:", error);
        }
    };

    const activeDP = database.find(dp => dp.id === selectedDpId);
    const activeVersion = activeDP?.versions.find(v => v.versionNumber === selectedVersionNum);
    const currentRequestType = activeVersion?.deployment?.isPublished ? "Change Request" : "Publication Request";

    const handleModalSave = async (message: string, isDraft: boolean) => {
        if (!activeDP || !activeVersion) return;

        if (isDraft) {
            updateDeploymentState({
                requestMessage: message,
                requestStatus: "Draft"
            });
            setIsModalOpen(false);
            return;
        }

        const publicationRequest = {
            id: String(Date.now()),
            date: new Date().toLocaleDateString('pt-BR').replace(/\//g, '.'),
            sender: activeDP.owner, 
            type: currentRequestType,
            dp: activeDP.name,
            subject: activeVersion.deployment.isPublished 
                ? `Change Request for ${activeDP.name} v${activeVersion.versionNumber}`
                : `Publication Request for ${activeDP.name} v${activeVersion.versionNumber}`,
            message: message,
            status: "Pending"
        };

        try {
            await fetch("http://localhost:3000/receivedRequests", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(publicationRequest)
            });

            updateDeploymentState({
                requestMessage: message,
                requestStatus: "Pending"
            });
            
            setIsModalOpen(false);
            alert("Request sent successfully! It is now pending approval.");
            
        } catch (error) {
            console.error("Failed to send request:", error);
        }
    };

    const handlePublish = () => updateDeploymentState({ isPublished: true, hasUnpublishedChanges: false });
    const handleUpdateEntry = () => updateDeploymentState({ hasUnpublishedChanges: false });

    if (isLoading || database.length === 0 || !activeVersion || !activeDP) return <div className="p-8 text-slate-400">Loading...</div>;

    const m = activeVersion.metadata;
    const i = activeVersion.implementation;

    const isGlobalMetadataFilled = !!(activeDP.name && activeDP.owner && activeDP.domain);
    const isVersionMetadataFilled = !!(m.source && m.dataModel && m.estimatedEOL);

    const isMetadataFilled = isGlobalMetadataFilled && isVersionMetadataFilled;
    const isImplementationFilled = !!(i.transformationsFile?.length > 0 && i.accessModesFile?.length > 0 && i.complianceCheckedBy);

    const canCreateRequest = isMetadataFilled &&
        isImplementationFilled &&
        (activeVersion.deployment.requestStatus === "Draft" || activeVersion.deployment.requestStatus === "Not created");

    const canPublish = !activeVersion.deployment.isPublished && activeVersion.deployment.requestStatus === "Accepted";

    const canUpdate = activeVersion.deployment.isPublished &&
        activeVersion.deployment.hasUnpublishedChanges &&
        activeVersion.deployment.requestStatus === "Accepted";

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
                        disabled={!canCreateRequest || (activeVersion.deployment.requestStatus === "Pending" || activeVersion.deployment.requestStatus === "Accepted" || activeVersion.deployment.requestStatus === "Rejected")}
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
                    dpOwner={activeDP.owner}
                    requestType={currentRequestType}
                    initialMessage={activeVersion.deployment.requestMessage}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleModalSave}
                />
            )}
        </div>
    );
}