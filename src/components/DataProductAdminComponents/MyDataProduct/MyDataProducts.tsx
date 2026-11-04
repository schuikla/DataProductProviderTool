import { useState, useEffect } from "react";
import type { DataProduct } from "../../../types/DataProductType";
import { DetailsModal } from "./DetailsModal";
import { StarRating } from "../../StarRating";
import { useAuth } from "../../../contexts/AuthContext";
import { Banner } from "../../Banner";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChartColumn } from "@fortawesome/free-solid-svg-icons";
import { faEnvelope } from '@fortawesome/free-regular-svg-icons';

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
                                <th className="px-6 py-3 font-semibold text-center whitespace-nowrap">Pending Requests</th>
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
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-4">
                                                <span className="font-semibold text-slate-900 text-sm tracking-tight">{dp.name}</span>
                                                <button
                                                    onClick={() => setSelectedDp(dp)}
                                                    className="px-3 py-1.5 rounded-md border text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-600 hover:text-white hover:border-purple-600 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
                                                >
                                                    Info
                                                </button>
                                            </div>
                                        </td>

                                        {/* Owner */}
                                        <td className="px-6 py-4 text-slate-600">{dp.owner}</td>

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

                                                <div className="relative group">
                                                    <button
                                                        type="button"
                                                        onClick={() => onNavigateTab("received-requests", dp.name)}
                                                        aria-label="View requests"
                                                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-purple-700 hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 transition-colors"
                                                    >
                                                        <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
                                                    </button>

                                                    <span
                                                        role="tooltip"
                                                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-lg ring-1 ring-slate-200/70 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-20 pointer-events-none"
                                                    >
                                                        View requests
                                                    </span>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Rating */}

                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-3">
                                                <StarRating rating={ratingValue} />

                                                <div className="relative group">
                                                    <button
                                                        type="button"
                                                        onClick={() => onNavigateTab("monitoring", dp.name)}
                                                        aria-label="View monitoring"
                                                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-500 hover:text-purple-700 hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 transition-colors"
                                                    >
                                                        <FontAwesomeIcon icon={faChartColumn} className="w-4 h-4" />
                                                    </button>
                                                    <span
                                                        role="tooltip"
                                                        className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-lg ring-1 ring-slate-200/70 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 z-20 pointer-events-none"
                                                    >
                                                        View monitoring
                                                    </span>
                                                </div>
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