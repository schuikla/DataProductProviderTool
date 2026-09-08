import { useState, useEffect } from "react";
import type { DataProduct } from "../../../types/DataProductType";
import { DetailsModal } from "./DetailsModal";
import { useAuth } from "../../../contexts/AuthContext";
import { Banner } from "../../Banner";
import { useAlert } from "../../../contexts/AlertProvider";

const API_URL = import.meta.env.VITE_API_URL;

export function ArchiveManager() {
    const { user } = useAuth();
    const { showAlert } = useAlert();
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    const [selectedDp, setSelectedDp] = useState<DataProduct | null>(null);

    useEffect(() => {
        setIsLoading(true);
        fetch(`${API_URL}/dataProducts?owner=${user?.username}`)
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch Data Products");
                return res.json();
            })
            .then((data: DataProduct[]) => {
                setDatabase(data);
            })
            .catch(err => console.error(err))
            .finally(() => setIsLoading(false));
    }, []);

    const retiredDataProducts = database.filter(dp =>
        dp.versions.some(v => v.deployment.requestStatus === "Discontinuated")
    );

    const getRetiredVersionsText = (dp: DataProduct) => {
        const retiredVersions = dp.versions.filter(v => v.deployment.requestStatus === "Discontinuated");

        if (retiredVersions.length === dp.versions.length) {
            return "All";
        }

        return retiredVersions.map(v => v.versionNumber).join(", ");
    };

    const handleUnretire = async (dpId: string, versionNum: string) => {
        const dpToUpdate = database.find(dp => dp.id === dpId);
        if (!dpToUpdate) return;

        if (confirm(`Are you sure you want to unretire Version ${versionNum} of ${dpToUpdate.name}? It will be restored as a Draft.`)) {
            try {
                const updatedVersions = dpToUpdate.versions.map(v => {
                    if (v.versionNumber === versionNum) {
                        return {
                            ...v,
                            deployment: {
                                ...v.deployment,
                                requestStatus: "Draft" as const, 
                                isPublished: false
                            }
                        };
                    }
                    return v;
                });

                const response = await fetch(`${API_URL}/dataProducts/${dpId}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ versions: updatedVersions })
                });

                if (!response.ok) throw new Error("Failed to unretire DP");

                showAlert(`Version ${versionNum} unretired successfully!`, "success");

                const updatedDBResponse = await fetch(`${API_URL}/dataProducts?owner=${user?.username}`);
                const updatedDB = await updatedDBResponse.json();
                setDatabase(updatedDB);
                
                const remainingRetired = updatedVersions.filter(v => v.deployment.requestStatus === "Discontinuated");
                if (remainingRetired.length === 0) {
                    setSelectedDp(null);
                } else {
                    setSelectedDp({ ...dpToUpdate, versions: updatedVersions });
                }

            } catch (error) {
                console.error("Error unretiring DP:", error);
                showAlert("An error occurred while trying to unretire the Data Product.", "error");
            }
        }
    };

    if (isLoading) return <div className="p-8 text-slate-400">Loading archive data...</div>;

    return (
        <div className="flex-1 overflow-y-auto">

            <Banner>
                This section serves as a historical record for your discontinued data products and versions. Here, you can browse through previously deregistered items to review their past metadata, implementation details, and recorded artifacts. Please note that data products in the Archive are read-only and can no longer be modified.
            </Banner>

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-100 mb-2">Retired Data Products</h2>
                <p className="text-sm text-slate-400">
                    A historical record of all data products and versions that have been deregistered or discontinued.
                </p>
            </div>

            {retiredDataProducts.length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-8 text-center text-slate-500">
                    No retired data products found in the archive.
                </div>
            ) : (
                <div className="border border-slate-700 rounded-md overflow-hidden bg-slate-950 shadow-sm max-w-4xl">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead className="bg-slate-900 text-slate-300">
                            <tr>
                                <th className="px-6 py-4 font-semibold border-b border-r border-slate-800 w-32">ID</th>
                                <th className="px-6 py-4 font-semibold border-b border-r border-slate-800">Name</th>
                                <th className="px-6 py-4 font-semibold border-b border-r border-slate-800 w-32 text-center">Version</th>
                                <th className="px-6 py-4 font-semibold border-b border-slate-800 w-24 text-center">Action</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-300">
                            {retiredDataProducts.map(dp => (
                                <tr key={dp.id} className="hover:bg-slate-800/50 transition-colors border-b border-slate-800 last:border-0">
                                    <td className="px-6 py-4 border-r border-slate-800 font-mono text-xs">{dp.id}</td>
                                    <td className="px-6 py-4 border-r border-slate-800 font-medium text-slate-200">{dp.name}</td>
                                    <td className="px-6 py-4 border-r border-slate-800 text-center">
                                        <span className="bg-slate-800 px-2 py-1 rounded text-xs font-semibold text-slate-400">
                                            {getRetiredVersionsText(dp)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => setSelectedDp(dp)}
                                            className="bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded transition-colors text-xs font-bold uppercase tracking-wider"
                                        >
                                            Info
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedDp && (
                <DetailsModal
                    dp={selectedDp}
                    isArchived={true}
                    onClose={() => setSelectedDp(null)}
                    onUnretire={handleUnretire}
                />
            )}
        </div>
    );
}