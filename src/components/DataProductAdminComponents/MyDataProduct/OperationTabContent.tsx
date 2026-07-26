import { useState, useEffect } from "react";
import { RatingLegendTooltip, StarRating } from "../../StarRating";
import { MetricCard } from "../../MetricCard";
import { InfoIcon } from "../../InfoIcon";
import type { ConsumerRating, Metric, MonitoringData, Period } from "../../../types/MetricsType";
import { DropDownFilter } from "../../DropDownFilter";
import { MetricPieChart } from "../../MetricPieChart";
import { AccessRequestsLineChart } from "./AccessRequestsLineChart";
import { DetailsModal } from "./DetailsModal";

export function OperationTabContent() {
    return (
        <div className="flex flex-col xl:flex-row gap-8 w-full h-full">
            <span className="text-slate-200 text-sm mb-4">Operation area explanation.</span>
        </div>
    );
}

export function MonitoringContent() {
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
            fetch(`${API_URL}/dataProducts`).then(res => res.json())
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

    const FILTER_OPTIONS = Object.keys(metricsData)
        .filter((key) => key !== 'General')
        .concat(['All published Data Products']);

    const generalMetrics = getGeneralMetrics(metricsData, metricTimeFilter);
    const metrics = filter === 'All published Data Products' ? generalMetrics : metricsData[filter][metricTimeFilter];
    const rating = getGeneralRating(ratingsData);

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