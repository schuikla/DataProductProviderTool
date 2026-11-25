import { useState, useEffect } from "react";
import type { DataProduct } from "../../../types/DataProductType";
import { DiscontinuationModal } from "./DiscontinuationModal";
import { useAlert } from "../../../contexts/AlertProvider";
import { useAuth } from "../../../contexts/AuthContext";
import type { DataProductSentRequest } from "../../../types/RequestsType";
import { Banner } from "../../Banner";

type ModalTarget = "consumers" | "providers" | null;

const API_URL = import.meta.env.VITE_API_URL;

export function RetirementManager() {
    const { user } = useAuth();
    const { showAlert } = useAlert();
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [selectedDpId, setSelectedDpId] = useState<string>("");
    const [selectedVersionNum, setSelectedVersionNum] = useState<string>("all");
    const [modalTarget, setModalTarget] = useState<ModalTarget>(null);

    useEffect(() => {
        setIsLoading(true);
        fetch(`${API_URL}/dataProducts`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch Data Products");
                return res.json();
            })
            .then((data: DataProduct[]) => {
                const userRelatedDPs = data.filter(dp => 
                    dp.owner === user?.username || 
                    dp.contacts?.some(contact => contact.name === user?.username)
                );

                setDatabase(userRelatedDPs);

                const initialPubDPs = data.filter(dp =>
                    dp.versions.some(v => v.deployment.isPublished)
                );

                if (initialPubDPs.length > 0) {
                    setSelectedDpId(initialPubDPs[0].id);
                    setSelectedVersionNum("all");
                }
            })
            .catch(err => console.error(err))
            .finally(() => setIsLoading(false));
    }, [user?.username]);

    const publishedDPs = database.filter(dp =>
        dp.versions.some(v => v.deployment.isPublished)
    );

    const activeDP = publishedDPs.find(dp => dp.id === selectedDpId) || publishedDPs[0];

    const publishedVersions = activeDP
        ? activeDP.versions.filter(v => v.deployment.isPublished)
        : [];

    useEffect(() => {
        if (publishedDPs.length > 0 && selectedDpId && !publishedDPs.some(dp => dp.id === selectedDpId)) {
            setSelectedDpId(publishedDPs[0].id);
            setSelectedVersionNum("all");
        }
    }, [database, selectedDpId, publishedDPs]);

    const getReceivers = () => {
        if (modalTarget === "consumers") return "Leonard Labes, Jan Schneider";
        if (modalTarget === "providers") {
            const versionToCheck = selectedVersionNum === "all"
                ? publishedVersions[0]
                : publishedVersions.find(v => v.versionNumber === selectedVersionNum);
            return `Providers of: ${versionToCheck?.metadata?.source || "Upstream Sources"}`;
        }
        return "";
    };

    const handleModalSave = async (message: string, isDraft: boolean) => {
        const date = new Date();
        const formattedDate = `${String(date.getDate()).padStart(2, "0")}.${String(date.getMonth() + 1).padStart(2, "0")}.${date.getFullYear()}`;

        const newRequest: DataProductSentRequest = {
            id: crypto.randomUUID(),
            dp: activeDP?.name,
            date: formattedDate,
            type: "General Inquiry",
            subject: `Notice of Discontinuation of ${activeDP?.name}`,
            receiver: getReceivers(),
            sender: user?.username || "Unknown User",
            message: message,
            status: isDraft ? "Draft" : "Sent"
        };

        try {
            const response = await fetch(`${API_URL}/sentRequests`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newRequest)
            });

            if (!response.ok) throw new Error("Failed to save request");

            showAlert(`Message ${isDraft ? 'saved as draft' : 'sent'} successfully!`, "success");
            setModalTarget(null);
        } catch (error) {
            console.error("Error posting to JSON server:", error);
            showAlert("An error occurred while trying to save the message.", "error");
        }
    };

    const handleDeregister = async () => {
        if (!activeDP) return;

        const scopeText = selectedVersionNum === "all" ? "ALL versions of" : `Version ${selectedVersionNum} of`;

        if (confirm(`Are you sure you want to retire ${scopeText} ${activeDP.name}? This action cannot be undone.`)) {
            try {
                const updatedVersions = activeDP.versions.map(v => {
                    if (selectedVersionNum === "all" || v.versionNumber === selectedVersionNum) {
                        return {
                            ...v,
                            deployment: {
                                ...v.deployment,
                                requestStatus: "Discontinuated" as const,
                                isPublished: false
                            }
                        };
                    }
                    return v;
                });

                const response = await fetch(`${API_URL}/dataProducts/${activeDP.id}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ versions: updatedVersions })
                });

                if (!response.ok) throw new Error("Failed to deregister Data Product");

                showAlert(`${activeDP.name} (${scopeText}) has been retired successfully.`, "success");

                const updatedDBResponse = await fetch(`${API_URL}/dataProducts`);
                const updatedDB = await updatedDBResponse.json();
                setDatabase(updatedDB);

            } catch (error) {
                console.error("Error updating Data Product on JSON server:", error);
                showAlert("An error occurred while trying to deregister the Data Product.", "error");
            }
        }
    };

    if (isLoading) return <div className="p-8 text-slate-500">Fetching data from server...</div>;

    if (publishedDPs.length === 0 || !activeDP) return (
        <div className="p-8 text-slate-500">
            No published Data Products available to retire.
        </div>
    );

    return (
        <div className="flex-1 overflow-y-auto max-w-6xl">
            <Banner type="warning">
                In this section, you can retire your data products or specific versions of them. Start by selecting the data product and version you want to retire. If you want to retire the complete data product select “all versions”. Before you can retire your data product you need to notify consumers and upstream providers.
            </Banner>

            <div className="flex items-start gap-8 mb-8 border-b border-slate-200 pb-6">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-4">
                        <select
                            value={selectedDpId}
                            onChange={(e) => {
                                setSelectedDpId(e.target.value);
                                setSelectedVersionNum("all");
                            }}
                            className="bg-white truncate pr-8 border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3.5 py-2 shadow-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 w-64 transition-all"
                        >
                            {publishedDPs.map(dp => <option key={dp.id} value={dp.id}>{dp.name || dp.id}</option>)}
                        </select>
                    </div>
                    <div className="flex items-center gap-4">
                        <select
                            value={selectedVersionNum}
                            onChange={(e) => setSelectedVersionNum(e.target.value)}
                            className="bg-white truncate pr-8 border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3.5 py-2 shadow-sm outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 w-64 transition-all"
                        >
                            <option value="all">All versions</option>
                            {publishedVersions.map(v => (
                                <option key={v.versionNumber} value={v.versionNumber}>Version {v.versionNumber}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex flex-col max-w-4xl pt-4">

                <div className="mb-10">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Notify consumers</h3>
                    <p className="text-sm text-slate-600 mb-4">
                        Click on the button below to create a new message automatically addressed to all consumers of {selectedVersionNum === 'all' ? 'any version of this Data Product' : `Version ${selectedVersionNum}`}. Enter a custom message text, e.g., to refer them to other data products or providers.
                    </p>
                    <button
                        onClick={() => setModalTarget("consumers")}
                        className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 px-6 rounded-lg transition-colors shadow-sm"
                    >
                        Create Message
                    </button>
                </div>

                <div className="mb-10">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Notify providers</h3>
                    <p className="text-sm text-slate-600 mb-4">
                        Click on the button below to create a new message automatically addressed to all upstream providers of your data product’s data sources. Enter a custom message text if you want.
                    </p>
                    <button
                        onClick={() => setModalTarget("providers")}
                        className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 px-6 rounded-lg transition-colors shadow-sm"
                    >
                        Create Message
                    </button>
                </div>

                <div className="pt-8 border-t border-slate-200">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Deregister & retire data product</h3>
                    <p className="text-sm text-slate-600 mb-4">
                        To deregister your data product from the data shop, click the button below. This will remove your data product’s entry in the data shop so that it cannot be found by consumers anymore. Afterwards, ensure that all deployed components of your data product are removed in order to save resources.
                    </p>
                    <button
                        onClick={handleDeregister}
                        className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 px-6 rounded-lg transition-colors shadow-sm"
                    >
                        Deregister Data Product
                    </button>
                </div>
            </div>

            {modalTarget && (
                <DiscontinuationModal
                    dpName={activeDP.name}
                    receivers={getReceivers()}
                    onClose={() => setModalTarget(null)}
                    onSave={handleModalSave}
                />
            )}
        </div>
    );
}