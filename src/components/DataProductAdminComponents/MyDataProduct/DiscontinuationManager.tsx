import { useState, useEffect } from "react";
import type { DataProduct } from "../../../types/DataProductType"; 
import { LAST_SELECTED_DP, LAST_SELECTED_VER } from "../BuildDataProduct/ComponentsManager";
import { DiscontinuationModal } from "./DiscontinuationModal";

type ModalTarget = "consumers" | "providers" | null;

const API_URL = "http://localhost:3000"; 

export function RetirementManager() {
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
                setDatabase(data);
                
                if (data.length > 0) {
                    const lastDp = sessionStorage.getItem(LAST_SELECTED_DP);
                    const lastVer = sessionStorage.getItem(LAST_SELECTED_VER);
                    
                    const dpExists = lastDp && data.some(d => d.id === lastDp);
                    const initialDpId = dpExists ? lastDp : data[0].id;
                    
                    setSelectedDpId(initialDpId);
                    
                    if (lastVer === "all") {
                        setSelectedVersionNum("all");
                    } else if (lastVer) {
                        const initialDp = data.find(d => d.id === initialDpId)!;
                        const verExists = initialDp.versions.some(v => v.versionNumber === lastVer);
                        setSelectedVersionNum(verExists ? lastVer : initialDp.versions[0].versionNumber);
                    }
                }
            })
            .catch(err => console.error(err))
            .finally(() => setIsLoading(false));
    }, []);

    useEffect(() => {
        if (database.length === 0 || !selectedDpId) return;

        const activeDP = database.find(dp => dp.id === selectedDpId);
        if (activeDP) {
            sessionStorage.setItem(LAST_SELECTED_DP, activeDP.id);
            if (selectedVersionNum !== "all") {
                sessionStorage.setItem(LAST_SELECTED_VER, selectedVersionNum);
            }
        }
    }, [selectedDpId, selectedVersionNum, database]);

    const activeDP = database.find(dp => dp.id === selectedDpId) || database[0];

    const getReceivers = () => {
        if (modalTarget === "consumers") return "Leonard Labes, Jan Schneider"; 
        if (modalTarget === "providers") {
            const versionToCheck = selectedVersionNum === "all" ? activeDP?.versions[0] : activeDP?.versions.find(v => v.versionNumber === selectedVersionNum);
            return `Providers of: ${versionToCheck?.metadata?.source || "Upstream Sources"}`;
        }
        return "";
    };

    const handleModalSave = async (message: string, isDraft: boolean) => {
        const date = new Date();
        const formattedDate = `${String(date.getDate()).padStart(2, "0")}.${String(date.getMonth() + 1).padStart(2, "0")}.${date.getFullYear()}`;

        const newRequest = {
            id: crypto.randomUUID(),
            dp: activeDP?.name,
            date: formattedDate,
            type: "Discontinuation Notice",
            subject: `Notice of Discontinuation of ${activeDP?.name}`,
            receiver: getReceivers(),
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

            alert(`Message ${isDraft ? 'saved as draft' : 'sent'} successfully!`);
            setModalTarget(null);
        } catch (error) {
            console.error("Error posting to JSON server:", error);
            alert("An error occurred while trying to save the message.");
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

                if (!response.ok) throw new Error("Failed to deregister DP");

                alert(`${activeDP.name} (${scopeText}) has been retired successfully.`);
                
                const updatedDBResponse = await fetch(`${API_URL}/dataProducts`);
                const updatedDB = await updatedDBResponse.json();
                setDatabase(updatedDB);

            } catch (error) {
                console.error("Error updating DP on JSON server:", error);
                alert("An error occurred while trying to deregister the Data Product.");
            }
        }
    };

    if (isLoading) return <div className="p-8 text-slate-400">Fetching data from server...</div>;
    if (database.length === 0 || !activeDP) return <div className="p-8 text-slate-400">No Data Products found.</div>;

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
                            <option value="all">All versions</option>
                            {activeDP.versions.map(v => (
                                <option key={v.versionNumber} value={v.versionNumber}>Version {v.versionNumber}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <div className="flex flex-col max-w-4xl pt-4">
                
                <div className="mb-10">
                    <h3 className="text-xl font-bold text-slate-100 mb-2">Notify consumers</h3>
                    <p className="text-sm text-slate-400 mb-4">
                        Send a message to all users and systems currently consuming {selectedVersionNum === 'all' ? 'any version of this Data Product' : `Version ${selectedVersionNum}`}.
                    </p>
                    <button 
                        onClick={() => setModalTarget("consumers")}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition-colors"
                    >
                        Create Message
                    </button>
                </div>

                <div className="mb-10">
                    <h3 className="text-xl font-bold text-slate-100 mb-2">Notify providers</h3>
                    <p className="text-sm text-slate-400 mb-4">
                        Inform the owners of the upstream data sources that their data will no longer be used by this product.
                    </p>
                    <button 
                        onClick={() => setModalTarget("providers")}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition-colors"
                    >
                        Create Message
                    </button>
                </div>

                <div className="pt-8 border-t border-slate-800">
                    <h3 className="text-xl font-bold text-slate-100 mb-2">Deregister & retire data product</h3>
                    <p className="text-sm text-slate-400 mb-4">
                        Permanently remove this data product from the Data Shop. It will no longer be discoverable or accessible by consumers.
                    </p>
                    <button 
                        onClick={handleDeregister}
                        className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition-colors"
                    >
                        Deregister DP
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