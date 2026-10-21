import { useState, useEffect } from "react";
import { RatingLegendTooltip, StarRating } from "../../StarRating";
import { MetricCard } from "../../MetricCard";
import { InfoIcon } from "../../InfoIcon";
import type { ConsumerRating, DataProductMetrics, Metric, MonitoringData, Period } from "../../../types/MetricsType";
import { DropDownFilter } from "../../DropDownFilter";
import { MetricPieChart } from "../../MetricPieChart";
import { AccessRequestsLineChart } from "./AccessRequestsLineChart";
import { DetailsModal } from "./DetailsModal";
import { Banner } from "../../Banner";
import { useAuth } from "../../../contexts/AuthContext";
import type { DataProduct } from "../../../types/DataProductType";

export function OperationTabContent() {
    return (
        <div className="flex flex-col gap-6 max-w-6xl">
            <p className="text-slate-700 leading-relaxed text-lg mb-2 font-normal">
                This tool helps you monitor your data products and manage requests directed at you, maintain and update your data products, and retire them once they are no longer useful.
            </p>

            <Banner>
                Depending on the request and the circumstances, you might want to take further action. This can include referring the person to another existing data product, invoking a change in your data product, or creating a new data product. See the Maintenance section for details.
            </Banner>

            <div className="mt-2">
                <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">
                    Types of requests and how to answer them
                </h3>

                <div className="grid md:grid-cols-2 gap-4">
                    {/* Access Requests */}
                    <div className="bg-indigo-50/60 border border-indigo-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-indigo-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-indigo-950 mb-1.5">Access Requests</h4>
                            <p className="text-sm text-indigo-900/80 leading-relaxed">
                                Data mesh users will ask for access to your data product. You need to consider the request, and depending on the person asking and their use case, you accept or reject it. Access requests should be accepted in accordance with regulations and policies. You might have to reject an access request, but you will be able to grant access if you take additional action.
                            </p>
                        </div>
                    </div>

                    {/* Problem Report */}
                    <div className="bg-rose-50/60 border border-rose-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-rose-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-rose-950 mb-1.5">Problem Report</h4>
                            <p className="text-sm text-rose-900/80 leading-relaxed">
                                Data mesh users might report problems they have with your data product. You need to consider and help them if possible, and depending on the problem, deny their request or take additional action.
                            </p>
                        </div>
                    </div>

                    {/* Change Request */}
                    <div className="bg-amber-50/60 border border-amber-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-amber-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-amber-950 mb-1.5">Change Request</h4>
                            <p className="text-sm text-amber-900/80 leading-relaxed">
                                Data mesh users might ask you to change your data product to fit their needs. You need to consider these requests and, depending on the details, deny their request or take additional action.
                            </p>
                        </div>
                    </div>

                    {/* New DP */}
                    <div className="bg-emerald-50/60 border border-emerald-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-emerald-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-emerald-950 mb-1.5">New DP</h4>
                            <p className="text-sm text-emerald-900/80 leading-relaxed">
                                Consumers might request that you develop a new data product. You need to consider their request and, depending on the details, deny their request or take additional action.
                            </p>
                        </div>
                    </div>

                    {/* General Inquiry */}
                    <div className="bg-fuchsia-50/60 border border-fuchsia-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-fuchsia-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-fuchsia-950 mb-1.5">General Inquiry</h4>
                            <p className="text-sm text-fuchsia-900/80 leading-relaxed">
                                Data mesh users might have general questions about your data products, documentation, or domain. Use this to provide guidance, share links to resources, or clarify concepts before a formal request is made.
                            </p>
                        </div>
                    </div>

                    {/* Publication Approval Request */}
                    <div className="bg-sky-50/60 border border-sky-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-sky-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-sky-950 mb-1.5">Publication Approval Request</h4>
                            <p className="text-sm text-sky-900/80 leading-relaxed">
                                Submitted when a developer attempts to publish a new data product. As the data product owner, you must review and approve this request to ensure all metadata and compliance requirements are met before it appears in the Data Shop.
                            </p>
                        </div>
                    </div>

                    {/* Update Approval Request */}
                    <div className="bg-orange-50/60 border border-orange-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-orange-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-orange-950 mb-1.5">Update Approval Request</h4>
                            <p className="text-sm text-orange-900/80 leading-relaxed">
                                Submitted when a developer requests to apply modifications to an already published data product. As the owner, you must review and approve these changes before they go live to maintain the integrity of the Data Shop.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function MonitoringContent() {
    const { user } = useAuth();
    const [filter, setFilter] = useState("All published Data Products");
    const [versionFilter, setVersionFilter] = useState("All versions");
    const [metricTimeFilter, setMetricTimeFilter] = useState<Period>("today");

    const [metricsData, setMetricsData] = useState<MonitoringData | null>(null);
    const [ratingsData, setRatingsData] = useState<ConsumerRating | null>(null);
    const [dataProductInformation, setDataProductInformation] = useState<any[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [openModal, setOpenModal] = useState(false);

    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        Promise.all([
            fetch(`${API_URL}/metrics`).then(res => res.json()),
            fetch(`${API_URL}/ratings`).then(res => res.json()),
            fetch(`${API_URL}/dataProducts`).then(res => res.json())
        ])
            .then(([fetchedMetrics, fetchedRatings, fetchedDataProduct]) => {
                const userRelatedDPs = fetchedDataProduct.filter((dp: DataProduct) =>
                    dp.owner === user?.username ||
                    dp.contacts?.some(contact => contact.name === user?.username)
                );

                setMetricsData(fetchedMetrics);
                setRatingsData(fetchedRatings);
                setDataProductInformation(userRelatedDPs);
                setIsLoading(false);
            })
            .catch(err => console.error("Erro ao carregar dados de monitoramento:", err));
    }, [user?.username]);

    useEffect(() => {
        setVersionFilter("All versions");
    }, [filter]);

    if (isLoading || !metricsData || !ratingsData || !dataProductInformation) {
        return <div className="text-slate-500 p-4">Loading monitoring data...</div>;
    }

    const publishedDPs = dataProductInformation.filter(dp =>
        dp.versions.some((v: any) => v.deployment?.isPublished)
    );

    const myProductNames = publishedDPs.map(dp => dp.name);

    const FILTER_OPTIONS = myProductNames.concat(['All published Data Products']);

    const selectedDPDetails = dataProductInformation.find((dp) => dp.name === filter);

    const myMetricsData = Object.keys(metricsData)
        .filter(key => myProductNames.includes(key))
        .reduce((obj, key) => {
            obj[key] = metricsData[key];
            return obj;
        }, {} as MonitoringData);

    const myRatingsData = Object.keys(ratingsData)
        .filter(key => myProductNames.includes(key))
        .reduce((obj, key) => {
            obj[key] = ratingsData[key];
            return obj;
        }, {} as ConsumerRating);

    if (Object.keys(myMetricsData).length === 0) {
        return (
            <div className="w-full h-full flex flex-col">
                <Banner type="info">You don't have any published Data Products with monitoring data yet.</Banner>
            </div>
        );
    }

    let versionOptions = ["All versions"];
    if (filter !== "All published Data Products" && myMetricsData[filter] && selectedDPDetails) {
        const activeNonRetiredVersions = selectedDPDetails.versions
            .filter((v: any) => v.deployment?.requestStatus !== "Discontinuated")
            .map((v: any) => v.versionNumber);

        const availableMetricsVersions = Object.keys(myMetricsData[filter])
            .filter(verNum => activeNonRetiredVersions.includes(verNum));

        versionOptions = versionOptions.concat(availableMetricsVersions);
    }

    let metricsToDisplay: Metric;
    let ratingToDisplay: number;

    if (filter === "All published Data Products") {
        const allActiveMetricsFlat: DataProductMetrics[] = [];
        const allActiveRatingsFlat: number[] = [];

        publishedDPs.forEach(dp => {
            const dpName = dp.name;
            const metricsObj = myMetricsData[dpName];
            const ratingsObj = myRatingsData[dpName];

            if (metricsObj) {
                dp.versions.forEach((v: any) => {
                    if (v.deployment?.requestStatus !== "Discontinuated" && metricsObj[v.versionNumber]) {
                        allActiveMetricsFlat.push(metricsObj[v.versionNumber]);
                        if (ratingsObj && ratingsObj[v.versionNumber] !== undefined) {
                            allActiveRatingsFlat.push(ratingsObj[v.versionNumber]);
                        }
                    }
                });
            }
        });

        metricsToDisplay = calculateAverageMetrics(allActiveMetricsFlat, metricTimeFilter);
        ratingToDisplay = calculateAverageRating(allActiveRatingsFlat);

    } else {
        const dpMetrics = myMetricsData[filter];
        const dpRatings = myRatingsData[filter];

        if (versionFilter === "All versions" && selectedDPDetails) {
            const activeVersionsForThisDP = selectedDPDetails.versions
                .filter((v: any) => v.deployment?.requestStatus !== "Discontinuated")
                .map((v: any) => v.versionNumber);

            const versionsFlat: DataProductMetrics[] = [];
            const ratingsFlat: number[] = [];

            activeVersionsForThisDP.forEach((verNum: string) => {
                if (dpMetrics && dpMetrics[verNum]) {
                    versionsFlat.push(dpMetrics[verNum]);
                }
                if (dpRatings && dpRatings[verNum] !== undefined) {
                    ratingsFlat.push(dpRatings[verNum]);
                }
            });

            metricsToDisplay = calculateAverageMetrics(versionsFlat, metricTimeFilter);
            ratingToDisplay = calculateAverageRating(ratingsFlat);
        } else {
            metricsToDisplay = dpMetrics[versionFilter][metricTimeFilter];
            ratingToDisplay = dpRatings[versionFilter];
        }
    }

    const absoluteGeneralMetrics = calculateAverageMetrics(
        Object.values(myMetricsData).flatMap(dpVersions => Object.values(dpVersions)),
        metricTimeFilter
    );

    return (
        <div className="w-full h-full flex flex-col">
            <div className="flex items-center gap-4">
                <DropDownFilter
                    options={FILTER_OPTIONS}
                    value={filter}
                    onChange={setFilter}
                />

                {filter !== "All published Data Products" && (
                    <div className="mb-6 w-48">
                        <select
                            value={versionFilter}
                            onChange={(e) => setVersionFilter(e.target.value)}
                            className="w-full bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
                        >
                            {versionOptions.map((option) => (
                                <option key={option} value={option}>
                                    {option === "All versions" ? option : `Version ${option}`}
                                </option>
                            ))}
                        </select>
                    </div>
                )}
            </div>

            <Banner type="info">Here you can monitor your data products performance and SLAs. Select the data product you want to observe and the time frame for which you want to see the metrics. Additionally, you can see the rating consumers are giving your data product. If you notice a significant non-fulfillment of SLAs or a drop in consumer interest, consider taking further action. See the Maintenance section for details. In other instances, you might choose to retire the current version or the complete data product. See the Retirement section for details.
            </Banner>

            {filter !== "All published Data Products" && selectedDPDetails && (
                <div className="mb-4">
                    <button
                        onClick={() => setOpenModal(true)}
                        className="bg-purple-100 text-purple-700 hover:bg-purple-600 hover:text-white px-3 py-1.5 rounded-md transition-colors text-xs font-bold uppercase tracking-wider border border-purple-200"
                    >
                        Info
                    </button>
                </div>
            )}

            <div className="flex items-center gap-3 mb-8 bg-slate-50 border border-slate-200/80 p-4 rounded-xl shadow-sm w-fit">
                <span className="text-slate-800 text-md font-semibold">Consumer Rating:</span>
                {ratingToDisplay !== undefined && !isNaN(ratingToDisplay) ? <StarRating rating={ratingToDisplay} /> : <span className="text-slate-500">No ratings available</span>}
                <div className="relative flex items-center group cursor-pointer">
                    <InfoIcon />
                    <RatingLegendTooltip />
                </div>
            </div>

            <div className="flex items-center justify-between mb-4">
                <span className="text-slate-800 text-md font-bold">Metrics:</span>
                <div className="w-36">
                    <select
                        value={metricTimeFilter}
                        onChange={(e) => setMetricTimeFilter(e.target.value as Period)}
                        className="w-full bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3 py-1.5 shadow-sm focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
                    >
                        <option value="today">Today</option>
                        <option value="week">Week</option>
                        <option value="month">Month</option>
                        <option value="year">Year</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {metricsToDisplay.accessRequests !== undefined && (
                    <AccessRequestsLineChart
                        generalData={absoluteGeneralMetrics.accessRequests}
                        specificData={filter === 'All published Data Products' ? undefined : metricsToDisplay.accessRequests}
                        specificName={filter === 'All published Data Products' ? undefined : `${filter} ${versionFilter !== "All versions" ? `v\${versionFilter}` : ""}`}
                        infoText="Shows the number of times consumers successfully accessed your data over the selected period."
                    />
                )}
                <div className="grid grid-cols-3 gap-4">
                    {metricsToDisplay.availability !== undefined && (
                        <MetricCard title="Availability of my data product" percentage={metricsToDisplay.availability} infoText="Shows the uptime percentage of your data product, indicating if it has been online and operating correctly." />
                    )}
                    {metricsToDisplay.completeness !== undefined && (
                        <MetricCard title="Data Completeness" percentage={metricsToDisplay.completeness} infoText="Shows the quality of your data based on the proportion of records without missing or null fields." />
                    )}
                    {metricsToDisplay.consumptionMode !== undefined && (
                        <MetricPieChart title="Consumption Mode" data={metricsToDisplay.consumptionMode} infoText="Shows how your data product is being consumed across the available access methods." />
                    )}
                </div>
            </div>

            {openModal && selectedDPDetails && (
                <DetailsModal
                    dp={selectedDPDetails}
                    isArchived={false}
                    onClose={() => setOpenModal(false)}
                />
            )}
        </div>
    );
}

function calculateAverageMetrics(metricsArray: DataProductMetrics[], period: Period): Metric {
    const total = metricsArray.length;

    if (total === 0) {
        return {
            availability: 0,
            completeness: 0,
            accessRequests: [],
            consumptionMode: []
        };
    }

    const values = metricsArray.map(m => m[period]);

    const allConsumptionModes = Array.from(
        new Set(values.flatMap((item) => item.consumptionMode.map((mode) => mode.name)))
    );

    return {
        availability: values.reduce((acc, item) => acc + item.availability, 0) / total,
        completeness: values.reduce((acc, item) => acc + item.completeness, 0) / total,
        accessRequests: values[0].accessRequests.map((_, index) => {
            const label = values[0].accessRequests[index].label;
            const sumOfSuccessful = values.reduce(
                (acc, item) => acc + (item.accessRequests[index]?.value || 0),
                0
            );
            return {
                label,
                value: sumOfSuccessful 
            };
        }),

        consumptionMode: allConsumptionModes.map((modeName) => {
            const sum = values.reduce((acc, item) => {
                const mode = item.consumptionMode.find((m) => m.name === modeName);
                return acc + (mode?.value || 0);
            }, 0);

            return {
                name: modeName,
                value: sum / total
            };
        })
    };
}

function calculateAverageRating(ratingsArray: number[]): number {
    const total = ratingsArray.length;
    if (total === 0) return 0;
    return ratingsArray.reduce((acc, val) => acc + val, 0) / total;
}