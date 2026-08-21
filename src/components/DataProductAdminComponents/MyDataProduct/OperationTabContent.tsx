import { useState, useEffect } from "react";
import { RatingLegendTooltip, StarRating } from "../../StarRating";
import { MetricCard } from "../../MetricCard";
import { InfoIcon } from "../../InfoIcon";
import type { ConsumerRating, Metric, MonitoringData, Period } from "../../../types/MetricsType";
import { DropDownFilter } from "../../DropDownFilter";
import { MetricPieChart } from "../../MetricPieChart";
import { AccessRequestsLineChart } from "./AccessRequestsLineChart";
import { DetailsModal } from "./DetailsModal";
import { Banner } from "../../Banner";
import { useAuth } from "../../../contexts/AuthContext";

export function OperationTabContent() {    
    return (
        <div className="flex flex-col gap-6 max-w-6xl">
            <p className="text-slate-300 leading-relaxed text-lg mb-2">
                This tool helps you monitor your data products and manage requests directed at you, maintain and update your data products, and retire them once they are no longer useful.
            </p>

            <Banner>
                Here, you receive messages from consumers and other providers. You can also send general inquiries to other providers. All other request types have to be sent through the Data Shop. You can find a description of the different types of requests below.
            </Banner>

            <p className="text-slate-300 leading-relaxed text-sm">
                Click on a received message to read and answer it. If it is an access request, you also have to specify whether you accept or reject the request. You can filter messages with the dropdown menu below.
            </p>

            <div className="mt-6">
                <h3 className="text-lg font-semibold text-slate-100 mb-4 border-b border-slate-800 pb-2">
                    Types of requests and how to answer them
                </h3>

                <div className="grid md:grid-cols-2 gap-4">
                    {/* Access Requests */}
                    <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-lg flex gap-4">
                        <div className="mt-1 flex-shrink-0 bg-blue-900/30 text-blue-400 p-2 rounded-md h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-200 mb-2">Access Requests</h4>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Data mesh users will ask for access to your data product. You need to consider the request, and depending on the person asking and their use case, you accept or reject it. Access requests should be accepted in accordance with regulations and policies. You might have to reject an access request, but you will be able to grant access if you take additional action.
                            </p>
                        </div>
                    </div>

                    {/* Problem Report */}
                    <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-lg flex gap-4">
                        <div className="mt-1 flex-shrink-0 bg-rose-900/30 text-rose-400 p-2 rounded-md h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-200 mb-2">Problem Report</h4>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Data mesh users might report problems they have with your data product. You need to consider and help them if possible, and depending on the problem, deny their request or take additional action.
                            </p>
                        </div>
                    </div>

                    {/* Change Request */}
                    <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-lg flex gap-4">
                        <div className="mt-1 flex-shrink-0 bg-amber-900/30 text-amber-400 p-2 rounded-md h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-200 mb-2">Change Request</h4>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Data mesh users might ask you to change your data product to fit their needs. You need to consider these requests and, depending on the details, deny their request or take additional action.
                            </p>
                        </div>
                    </div>

                    {/* New DP */}
                    <div className="bg-slate-800/40 border border-slate-700/50 p-5 rounded-lg flex gap-4">
                        <div className="mt-1 flex-shrink-0 bg-emerald-900/30 text-emerald-400 p-2 rounded-md h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        </div>
                        <div>
                            <h4 className="font-semibold text-slate-200 mb-2">New DP</h4>
                            <p className="text-sm text-slate-400 leading-relaxed">
                                Consumers might request that you develop a new data product. You need to consider their request and, depending on the details, deny their request or take additional action.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <Banner>
                Depending on the request and the circumstances, you might want to take further action. This can include referring the person to another existing data product, invoking a change in your data product, or creating a new data product. See the Maintenance section for details.
            </Banner>
        </div>
    );
}

export function MonitoringContent() {
    const { user } = useAuth();
    const [filter, setFilter] = useState("All published Data Products");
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
            fetch(`${API_URL}/dataProducts?owner=${user?.username}`).then(res => res.json())
        ])
            .then(([fetchedMetrics, fetchedRatings, fetchedDataProduct]) => {
                setMetricsData(fetchedMetrics);
                setRatingsData(fetchedRatings);
                setDataProductInformation(fetchedDataProduct);
                setIsLoading(false);
            })
            .catch(err => console.error("Erro ao carregar dados de monitoramento:", err));
    }, []);

    if (isLoading || !metricsData || !ratingsData || !dataProductInformation) {
        return <div className="text-slate-400 p-4">Loading monitoring data...</div>;
    }

    const myProductNames = dataProductInformation.map(dp => dp.name);

    const FILTER_OPTIONS = myProductNames.concat(['All published Data Products']);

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

    const generalMetrics = getGeneralMetrics(myMetricsData, metricTimeFilter);
    const metrics = filter === 'All published Data Products' ? generalMetrics : myMetricsData[filter][metricTimeFilter];
    const rating = getGeneralRating(myRatingsData);

    const availability = metrics?.availability;

    const upstreamAvailability = metrics?.upstreamAvailability;
    const consumptionModeData = metrics?.consumptionMode;
    const accessRequests = metrics?.accessRequests;

    const selectedDPDetails = dataProductInformation.find((dp) => dp.name === filter);

    return (
        <div className="w-full h-full flex flex-col">
            <div className="flex items-center gap-4">
                <DropDownFilter
                    options={FILTER_OPTIONS}
                    value={filter}
                    onChange={setFilter}
                />
            </div>

            <Banner type="info">Here you can monitor your data products performance and SLAs. Select the data product you want to observe and the time frame for which you want to see the metrics. Additionally, you can see the rating consumers are giving your data product. If you notice a significant non-fulfillment of SLAs or a drop in consumer interest, consider taking further action. See the Maintenance section for details. In other instances, you might choose to retire the current version or the complete data product. See the Retirement section for details.
            </Banner>

            {filter !== "All published Data Products" && selectedDPDetails && (
                <div className="mb-4">
                    <button
                        onClick={() => setOpenModal(true)}
                        className="bg-blue-600/20 text-blue-400 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded transition-colors text-xs font-bold uppercase tracking-wider"
                    >
                        Info
                    </button>
                </div>
            )}



            <div className="flex items-center gap-3 mb-8">
                <span className="text-slate-200 text-md">Consumer Rating:</span>
                {rating !== undefined && <StarRating rating={rating} />}
                <div className="relative flex items-center group cursor-pointer">
                    <InfoIcon />
                    <RatingLegendTooltip />
                </div>
            </div>


            <div className="flex items-center justify-between mb-4">
                <span className="text-slate-200 text-md">Metrics:</span>
                <div className="w-32">
                    <select
                        value={metricTimeFilter}
                        onChange={(e) => setMetricTimeFilter(e.target.value as Period)}
                        className="w-full bg-slate-900 border border-slate-600 text-slate-200 text-sm rounded px-3 py-1 focus:outline-none focus:border-blue-500"
                    >
                        <option value="today">Today</option>
                        <option value="week">Week</option>
                        <option value="month">Month</option>
                        <option value="year">Year</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {accessRequests !== undefined && (
                    <AccessRequestsLineChart
                        generalData={generalMetrics.accessRequests}
                        specificData={filter !== 'All published Data Products' ? metrics.accessRequests : undefined}
                        specificName={filter !== 'All published Data Products' ? filter : undefined}
                    />
                )}
                <div className="grid grid-cols-3 gap-4">
                    {availability !== undefined && (
                        <MetricCard title="Availability of my data product" percentage={availability} infoText="This is the availability of your data product." />
                    )}
                    {upstreamAvailability !== undefined && (
                        <MetricCard title="Availability of data products used by my data product" percentage={upstreamAvailability} infoText="This is the availability of data products used by your data product." />
                    )}
                    {consumptionModeData && (
                        <MetricPieChart title="Consumption Mode" data={consumptionModeData} />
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

function getGeneralMetrics(data: MonitoringData, period: Period): Metric {
    const values = Object.values(data).map((dp) => dp[period]);
    const total = values.length;

    return {
        availability: values.reduce((acc, item) => acc + item.availability, 0) / total,
        upstreamAvailability: values.reduce((acc, item) => acc + item.upstreamAvailability, 0) / total,
        accessRequests: values[0].accessRequests.map((_, index) => {
            const label = values[0].accessRequests[index].label;
            const sumOfSuccessful = values.reduce(
                (acc, item) => acc + (item.accessRequests[index].value || 0),
                0
            );
            return {
                label,
                value: sumOfSuccessful
            };
        }),
        consumptionMode: [
            {
                name: 'Download',
                value: values.reduce((acc, item) => acc + (item.consumptionMode.find((mode) => mode.name === 'Download')?.value || 0), 0) / total,
            },
            {
                name: 'Direct Access',
                value: values.reduce((acc, item) => acc + (item.consumptionMode.find((mode) => mode.name === 'Direct Access')?.value || 0), 0) / total,
            },
            {
                name: 'API Access',
                value: values.reduce((acc, item) => acc + (item.consumptionMode.find((mode) => mode.name === 'API Access')?.value || 0), 0) / total,
            },
        ],
    };
}

function getGeneralRating(data: ConsumerRating): number {
    const values = Object.values(data);
    const total = values.length;
    return values.reduce((acc, item) => acc + item, 0) / total;
}