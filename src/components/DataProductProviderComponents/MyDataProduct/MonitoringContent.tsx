import { useEffect, useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import type { ConsumerRating, DataProductMetrics, Metric, MonitoringData, Period } from "../../../types/MetricsType";
import type { DataProduct } from "../../../types/DataProductType";
import { Banner } from "../../Banner";
import { DropDownFilter } from "../../DropDownFilter";
import { RatingLegendTooltip, StarRating } from "../../StarRating";
import { InfoIcon } from "../../InfoIcon";
import { AccessRequestsLineChart } from "./AccessRequestsLineChart";
import { MetricCard } from "../../MetricCard";
import { MetricPieChart } from "../../MetricPieChart";
import { DetailsModal } from "./DetailsModal";

export function MonitoringContent({ initialDpFilter, onNavigateImplementationTab }: { initialDpFilter?: string | null; onNavigateImplementationTab: (tabName: string, selectedDpName?: string) => void }) {
    const { user } = useAuth();
    const [filter, setFilter] = useState(initialDpFilter || "All published Data Products");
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
            metricsToDisplay = dpMetrics?.[versionFilter]?.[metricTimeFilter] ?? {
                availability: 0,
                completeness: 0,
                accessRequests: [],
                consumptionMode: []
            };
            ratingToDisplay = dpRatings?.[versionFilter] ?? NaN;
        }
    }

    const absoluteGeneralMetrics = calculateAverageMetrics(
        Object.values(myMetricsData).flatMap(dpVersions => Object.values(dpVersions)),
        metricTimeFilter
    );

    return (
        <div className="w-full flex flex-col max-w-6xl pb-6">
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
                            className="w-full truncate pr-8 bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3 py-2 shadow-sm focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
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

            <div className="flex items-center gap-3 mb-8 w-fit">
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
                        className="w-full truncate pr-8 bg-white border border-slate-300 text-slate-800 text-sm font-medium rounded-lg px-3 py-1.5 shadow-sm focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all"
                    >
                        <option value="today">Today</option>
                        <option value="week">Week</option>
                        <option value="month">Month</option>
                        <option value="year">Year</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {metricsToDisplay.accessRequests && metricsToDisplay.accessRequests.length > 0 && (
                    <AccessRequestsLineChart
                        generalData={absoluteGeneralMetrics.accessRequests}
                        specificData={filter === 'All published Data Products' ? undefined : metricsToDisplay.accessRequests}
                        specificName={filter === 'All published Data Products' ? undefined : `${filter} ${versionFilter !== "All versions" ? `v${versionFilter}` : ""}`}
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
                        <MetricPieChart title="Output Ports Usage" data={metricsToDisplay.consumptionMode} infoText="Shows how your data product is being consumed across the available access methods." />
                    )}
                </div>
            </div>

            {openModal && selectedDPDetails && (
                <DetailsModal
                    dp={selectedDPDetails}
                    isArchived={false}
                    onClose={() => setOpenModal(false)}
                    onNavigateTab={onNavigateImplementationTab}
                />
            )}
        </div>
    );
}

function calculateAverageMetrics(metricsArray: DataProductMetrics[], period: Period): Metric {
    const validMetrics = metricsArray.filter(Boolean);
    const total = validMetrics.length;

    if (total === 0) {
        return {
            availability: 0,
            completeness: 0,
            accessRequests: [],
            consumptionMode: []
        };
    }

    const values = validMetrics.map(m => m[period]).filter(Boolean);
    if (values.length === 0) {
        return {
            availability: 0,
            completeness: 0,
            accessRequests: [],
            consumptionMode: []
        };
    }

    const allConsumptionModes = Array.from(
        new Set(values.flatMap((item) => (item.consumptionMode || []).map((mode) => mode.name)))
    );

    const baseAccessRequests = values[0]?.accessRequests || [];

    return {
        availability: values.reduce((acc, item) => acc + (item.availability || 0), 0) / values.length,
        completeness: values.reduce((acc, item) => acc + (item.completeness || 0), 0) / values.length,
        accessRequests: baseAccessRequests.map((req, index) => {
            const sumOfSuccessful = values.reduce(
                (acc, item) => acc + (item.accessRequests?.[index]?.value || 0),
                0
            );
            return {
                label: req.label,
                value: sumOfSuccessful
            };
        }),
        consumptionMode: allConsumptionModes.map((modeName) => {
            const sum = values.reduce((acc, item) => {
                const mode = item.consumptionMode?.find((m) => m.name === modeName);
                return acc + (mode?.value || 0);
            }, 0);

            return {
                name: modeName,
                value: sum / values.length
            };
        })
    };
}

function calculateAverageRating(ratingsArray: number[]): number {
    const total = ratingsArray.length;
    if (total === 0) return 0;
    return ratingsArray.reduce((acc, val) => acc + val, 0) / total;
}