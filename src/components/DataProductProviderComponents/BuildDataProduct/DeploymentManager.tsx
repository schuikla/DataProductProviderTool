import { useState, useEffect } from "react";
import { generateEmptyDP, type DataProduct, type DataProductVersion } from "../../../types/DataProductType";
import { LAST_SELECTED_DP, LAST_SELECTED_VER } from "./ComponentsManager";
import { PublicationRequestModal } from "./PublicationRequestModal";
import { StatusBadge } from "../../StatusBadge";
import type { DataProductReceivedRequest, DataProductSentRequest } from "../../../types/RequestsType";
import { useAuth } from "../../../contexts/AuthContext";
import { generateEmptyMetrics } from "../../../types/MetricsType";
import { useAlert } from "../../../contexts/AlertProvider";
import { Banner } from "../../Banner";

export function DeploymentManager() {
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [selectedDpId, setSelectedDpId] = useState<string>("");
    const [selectedVersionNum, setSelectedVersionNum] = useState<string>("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const { user } = useAuth();
    const { showAlert } = useAlert();

    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        const lastDp = sessionStorage.getItem(LAST_SELECTED_DP);
        const lastVer = sessionStorage.getItem(LAST_SELECTED_VER);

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
            const res = await fetch(`${API_URL}/dataProducts/${selectedDpId}`, {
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
    const currentRequestType = activeVersion?.deployment?.isPublished ? "Update Approval Request" : "Publication Approval Request";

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

        const publicationReceivedRequest: DataProductReceivedRequest = {
            id: String(Date.now()),
            date: new Date().toLocaleDateString('pt-BR').replace(/\//g, '.'),
            sender: user?.username || "Unknown User",
            receiver: activeDP.owner,
            type: currentRequestType,
            dp: activeDP.name,
            subject: activeVersion.deployment.isPublished
                ? `Update Approval Request for ${activeDP.name} v${activeVersion.versionNumber}`
                : `Publication Approval Request for ${activeDP.name} v${activeVersion.versionNumber}`,
            message: message,
            status: "Pending"
        };

        const publicationSentRequest: DataProductSentRequest = {
            id: String(Date.now()),
            date: new Date().toLocaleDateString('pt-BR').replace(/\//g, '.'),
            sender: user?.username || "Unknown User",
            receiver: activeDP.owner,
            type: currentRequestType,
            dp: activeDP.name,
            subject: activeVersion.deployment.isPublished
                ? `Update Approval Request for ${activeDP.name} v${activeVersion.versionNumber}`
                : `Publication Approval Request for ${activeDP.name} v${activeVersion.versionNumber}`,
            message: message,
            status: "Sent"
        };

        try {
            await fetch(`${API_URL}/receivedRequests`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(publicationReceivedRequest)
            });

            await fetch(`${API_URL}/sentRequests`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(publicationSentRequest)
            });

            if (!activeVersion.deployment.isPublished) {
                const [metricsResponse, ratingsResponse] = await Promise.all([
                    fetch(`${API_URL}/metrics`),
                    fetch(`${API_URL}/ratings`)
                ]);
                const existingMetrics = await metricsResponse.json();
                const existingRatings = await ratingsResponse.json();

                const currentDpMetrics = existingMetrics[activeDP.name] || {};
                const currentDpRatings = existingRatings[activeDP.name] || {};

                let metricsToSave = generateEmptyMetrics();
                let ratingToSave = 0;

                if (activeDP.name === "Research and Development Sustainability Data" && activeVersion.versionNumber === "2") {
                    ratingToSave = 4.0;
                    metricsToSave = {
                        today: {
                            availability: 99.9, completeness: 98,
                            accessRequests: [
                                { label: "00:00", value: 12 }, { label: "06:00", value: 45 },
                                { label: "12:00", value: 85 }, { label: "18:00", value: 50 }
                            ],
                            consumptionMode: [
                                { name: "Data Duplication", value: 15 }, { name: "API Access", value: 85 }
                            ]
                        },
                        week: {
                            availability: 99.9, completeness: 98,
                            accessRequests: [
                                { label: "Mon", value: 120 }, { label: "Tue", value: 150 }, { label: "Wed", value: 180 },
                                { label: "Thu", value: 210 }, { label: "Fri", value: 190 }, { label: "Sat", value: 60 }, { label: "Sun", value: 40 }
                            ],
                            consumptionMode: [
                                { name: "Data Duplication", value: 15 }, { name: "API Access", value: 85 }
                            ]
                        },
                        month: {
                            availability: 99.8, completeness: 97,
                            accessRequests: [
                                { label: "Week 1", value: 500 }, { label: "Week 2", value: 650 },
                                { label: "Week 3", value: 720 }, { label: "Week 4", value: 800 }
                            ],
                            consumptionMode: [
                                { name: "Data Duplication", value: 15 }, { name: "API Access", value: 85 }
                            ]
                        },
                        year: {
                            availability: 99.8, completeness: 97,
                            accessRequests: [
                                { label: "Q1", value: 0 }, { label: "Q2", value: 0 },
                                { label: "Q3", value: 500 }, { label: "Q4", value: 2670 }
                            ],
                            consumptionMode: [
                                { name: "Data Duplication", value: 15 }, { name: "API Access", value: 85 }
                            ]
                        }
                    };
                }

                if (!currentDpMetrics[activeVersion.versionNumber]) {
                    await fetch(`${API_URL}/metrics`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            [activeDP.name]: {
                                ...currentDpMetrics, 
                                [activeVersion.versionNumber]: metricsToSave 
                            }
                        })
                    });
                }

                if (currentDpRatings[activeVersion.versionNumber] === undefined) {
                    await fetch(`${API_URL}/ratings`, {
                        method: "PATCH",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            [activeDP.name]: {
                                ...currentDpRatings, 
                                [activeVersion.versionNumber]: ratingToSave
                            }
                        })
                    });
                }
            }

            updateDeploymentState({
                requestMessage: message,
                requestStatus: "Pending"
            });

            setIsModalOpen(false);
            showAlert("Request sent successfully! It is now pending approval.", "success");

        } catch (error) {
            console.error("Failed to send request:", error);
            showAlert("Failed to send request.", "error");
        }
    };

    const handlePublish = () => {
        updateDeploymentState({
            isPublished: true,
            hasUnpublishedChanges: false,
            requestStatus: "Not created",
            requestMessage: ""
        });
    };

    const handleUpdateEntry = () => {
        updateDeploymentState({
            hasUnpublishedChanges: false,
            requestStatus: "Not created",
            requestMessage: ""
        });
    };

    if (isLoading || database.length === 0 || !activeVersion || !activeDP) return <div className="p-8 text-slate-500">Loading...</div>;

    const activeVersionData = activeVersion;
    const m = activeVersionData.metadata;
    const i = activeVersionData.implementation;
    const status = activeVersionData.deployment.requestStatus;
    const isPublished = activeVersionData.deployment.isPublished;
    const hasUnpublishedChanges = activeVersionData.deployment.hasUnpublishedChanges;

    const isGlobalMetadataFilled = !!(activeDP.name && activeDP.owner && activeDP.domain && activeDP.description && activeDP.id);
    const isVersionMetadataFilled = !!(m.source && m.endpoints && m.regulations && m.versionDescription);
    const isMetadataFilled = isGlobalMetadataFilled && isVersionMetadataFilled;
    const isImplementationFilled = !!(i.transformationsFile?.length > 0 && i.accessModesFile?.length > 0 && i.complianceCheckedBy);

    const canCreateRequest = isMetadataFilled && isImplementationFilled &&
        (status === "Draft" || status === "Not created" || status === "Rejected");

    const canPublish = !isPublished && status === "Accepted";
    const canUpdate = isPublished && hasUnpublishedChanges && status === "Accepted";

    return (
        <div className="flex-1 overflow-y-auto max-w-6xl">
            <Banner>
                In this section, you will finalise your data product by requesting permission to publish it from the Data Product Owner. Once you have received permission, you can initiate publication or update. Select an existing DP and the version you want to publish or update.
            </Banner>
            <div className="flex items-start gap-8 mb-8 border-b border-slate-200 pb-6">
                <div className="flex flex-col gap-4">
                    <select
                        value={selectedDpId}
                        onChange={(e) => setSelectedDpId(e.target.value)}
                        className="bg-white truncate pr-8 border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3.5 py-2 shadow-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 w-64 transition-all"
                    >
                        {database
                            .filter(dp => dp.versions.some(v => v.deployment.requestStatus !== 'Discontinuated'))
                            .map(dp => <option key={dp.id} value={dp.id}>{dp.name || dp.id}</option>)}
                    </select>
                    <select
                        value={selectedVersionNum}
                        onChange={(e) => setSelectedVersionNum(e.target.value)}
                        className="bg-white truncate pr-8 border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3.5 py-2 shadow-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 w-64 transition-all"
                    >
                        {activeDP?.versions
                            .filter(v => v.deployment.requestStatus !== 'Discontinuated')
                            .map(v => <option key={v.versionNumber} value={v.versionNumber}>Version {v.versionNumber}</option>)}
                    </select>
                </div>
            </div>

            <div className="flex flex-col max-w-4xl pt-4">

                {!isPublished ? (
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Publish Data Product</h3>
                        <p className="text-sm text-slate-600 mb-6">Use the button below to create a publication request that will be addressed to the owner of the data product. Once they approve your request, the request status will switch to “Approved”. Once this happens, you can initiate the publication process. You can only create the request if all mandatory fields in the implementation phase are filled in.</p>
                        <p className="text-sm text-slate-600 mb-6">Before you publish your data product to the data shop, ensure that all information is correct. Once you have received publication approval, use the button below to publish your data product.</p>

                        <div className="flex gap-4 items-center mb-4">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                disabled={!canCreateRequest}
                                className="bg-white hover:bg-slate-50 text-slate-800 font-bold py-2.5 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-slate-300 shadow-sm"
                            >
                                Create Request
                            </button>

                            <button
                                onClick={handlePublish}
                                disabled={!canPublish}
                                className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                            >
                                Publish Data Product
                            </button>
                        </div>

                        {!isMetadataFilled || !isImplementationFilled ? (
                            <p className="text-xs text-rose-600 font-bold mb-4">
                                Please fill out all required fields in Components and Metadata to unlock.
                            </p>
                        ) : null}

                        <p className="text-sm text-slate-800 font-semibold mt-2 flex items-center gap-2">
                            Request Status: <StatusBadge status={status} />
                        </p>
                    </div>
                ) : (
                    <div className="mb-12">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Update Data Shop Entry</h3>
                        <p className="text-sm text-slate-600 mb-6">Use the button below to create an update request that will be addressed to the owner of the data product. Once they approve your request, the request status will switch to “Approved”. Once this happens, you can initiate the update process. You can only create the request if all mandatory fields in the implementation phase are filled in.</p>
                        <p className="text-sm text-slate-600 mb-6">Before you update your data product in the data shop, ensure that all information is correct. Once you have received update approval, use the button below to update your data product.</p>

                        {!hasUnpublishedChanges ? (
                            <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl text-emerald-800 text-sm font-medium shadow-sm">
                                This version is currently published and up-to-date in the Data Shop. No unpublished changes detected.
                            </div>
                        ) : (
                            <>
                                <div className="flex gap-4 items-center mb-4">
                                    <button
                                        onClick={() => setIsModalOpen(true)}
                                        disabled={!canCreateRequest}
                                        className="bg-white hover:bg-slate-50 text-slate-800 font-bold py-2.5 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed border border-slate-300 shadow-sm"
                                    >
                                        Create Update Request
                                    </button>

                                    <button
                                        onClick={handleUpdateEntry}
                                        disabled={!canUpdate}
                                        className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                                    >
                                        Update Entry
                                    </button>
                                </div>

                                <p className="text-sm text-slate-800 font-semibold mt-2 flex items-center gap-2">
                                    Request Status: <StatusBadge status={status} />
                                </p>
                            </>
                        )}
                    </div>
                )}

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