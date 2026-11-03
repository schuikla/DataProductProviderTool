import { useState, useEffect } from "react";
import type { DataProduct } from "../../../types/DataProductType";
import { DetailsModal } from "./DetailsModal";
import { StarRating } from "../../StarRating";
import { useAuth } from "../../../contexts/AuthContext";
import { Banner } from "../../Banner";

interface MyDataProductsProps {
    onNavigateTab: (tabName: string, selectedDpName?: string) => void;
    onNavigateImplementationTab?: (tabName: string, selectedDpName?: string) => void;
}

export function MyDataProducts({ onNavigateTab, onNavigateImplementationTab }: MyDataProductsProps) {
    const { user } = useAuth();
    const [database, setDatabase] = useState<DataProduct[]>([]);
    const [ratingsData, setRatingsData] = useState<Record<string, any>>({});
    const [receivedRequests, setReceivedRequests] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedDp, setSelectedDp] = useState<DataProduct | null>(null);

    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        Promise.all([
            fetch(`${API_URL}/dataProducts`).then(res => res.json()),
            fetch(`${API_URL}/ratings`).then(res => res.json()),
            fetch(`${API_URL}/receivedRequests`).then(res => res.json())
        ])
            .then(([dpData, ratingsRes, requestsRes]) => {
                const userRelatedDPs = dpData.filter((dp: DataProduct) =>
                    dp.owner === user?.username ||
                    dp.contacts?.some(contact => contact.name === user?.username)
                );

                setDatabase(userRelatedDPs);
                setRatingsData(ratingsRes || {});
                setReceivedRequests(requestsRes || []);
                setIsLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch page data:", err);
                setIsLoading(false);
            });
    }, [user?.username]);

    if (isLoading) {
        return <div className="p-8 text-slate-500">Loading data products information...</div>;
    }

    const getPendingCountForDp = (dpName: string) => {
        return receivedRequests.filter(
            req => req.dp === dpName && req.status === "Pending"
        ).length;
    };

    const getRatingForDp = (dpName: string) => {
        const dpRatings = ratingsData[dpName];
        if (typeof dpRatings === 'number') return dpRatings;
        if (dpRatings && typeof dpRatings === 'object') {
            const values = Object.values(dpRatings) as number[];
            if (values.length === 0) return 0;
            return values.reduce((acc, val) => acc + val, 0) / values.length;
        }
        return 0;
    };

    return (
        <div className="flex-1 overflow-y-auto max-w-7xl mx-auto">
            <Banner type="info">
                Overview of all your data products. Use the actions below to inspect details, review pending requests, or check performance metrics.
            </Banner>

            {database.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-lg p-8 text-center text-slate-500 shadow-sm">
                    No data products found.
                </div>
            ) : (
                <div className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-3 font-semibold w-32">ID</th>
                                <th className="px-6 py-3 font-semibold">Name</th>
                                <th className="px-6 py-3 font-semibold">Owner</th>
                                <th className="px-6 py-3 font-semibold text-center w-28">Details</th>
                                <th className="px-6 py-3 font-semibold text-center w-40">Pending Requests</th>
                                <th className="px-6 py-3 font-semibold text-center w-48">Rating</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 text-slate-700">
                            {database.map(dp => {
                                const pendingCount = getPendingCountForDp(dp.name);
                                const ratingValue = getRatingForDp(dp.name);

                                return (
                                    <tr key={dp.id} className="hover:bg-slate-50/80 transition-colors">
                                        {/* ID */}
                                        <td className="px-6 py-4 font-mono text-xs text-slate-500">{dp.id}</td>

                                        {/* Name */}
                                        <td className="px-6 py-4 font-medium text-slate-900">{dp.name}</td>

                                        {/* Owner */}
                                        <td className="px-6 py-4 text-slate-600">{dp.owner}</td>

                                        {/* Info Button */}
                                        <td className="px-6 py-4 text-center">
                                            <button
                                                    onClick={() => setSelectedDp(dp)}
                                                    className="text-purple-600 hover:text-purple-800 hover:underline text-sm font-medium transition-colors"
                                                >
                                                    View details
                                                </button>
                                        </td>

                                        {/* Pending Requests */}

                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-3">
                                                <span
                                                    className={`inline-flex items-center justify-center min-w-7 h-7 px-2 rounded-full text-xs font-semibold ${pendingCount > 0
                                                        ? "bg-amber-100 text-amber-800"
                                                        : "bg-slate-100 text-slate-500"
                                                        }`}
                                                >
                                                    {pendingCount}
                                                </span>

                                                <button
                                                    onClick={() => onNavigateTab("received-requests", dp.name)}
                                                    className="text-purple-600 hover:text-purple-800 hover:underline text-sm font-medium transition-colors"
                                                >
                                                    View requests
                                                </button>
                                            </div>
                                        </td>

                                        {/* Rating */}

                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-3">
                                                <StarRating rating={ratingValue} />

                                                <button
                                                    onClick={() => onNavigateTab("monitoring", dp.name)}
                                                    className="text-purple-600 hover:text-purple-800 hover:underline text-sm font-medium transition-colors whitespace-nowrap"
                                                >
                                                    View Monitoring
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}

            {selectedDp && (
                <DetailsModal
                    dp={selectedDp}
                    isArchived={false}
                    onClose={() => setSelectedDp(null)}
                    onNavigateTab={onNavigateImplementationTab}
                />
            )}
        </div>
    );
}