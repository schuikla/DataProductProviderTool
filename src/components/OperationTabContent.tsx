import { useState } from "react";
import { monitoringMock } from "../mocks/monitoringMock";
import { StarRating } from "./StarRating";
import { MetricCard } from "./MetricCard";
import { InfoIcon } from "./InfoIcon";
import type { Metric, MonitoringData, Period } from "../types/MetricsType";
import { DropDownFilter } from "./DropDownFilter";

const FILTER_OPTIONS = monitoringMock ? Object.keys(monitoringMock).filter((key) => key !== 'General').concat(['All']) : [];

export function OperationTabContent() {
    return (
        <div className="flex flex-col xl:flex-row gap-8 w-full h-full">
            <span className="text-slate-200 text-sm mb-4">Operation area explanation.
            </span>
        </div>
    );
}

export function MonitoringContent() {
    const [filter, setFilter] = useState("All");
    const [metricTimeFilter, setMetricTimeFilter] = useState<Period>("today");

    const generalMetrics = getGeneralMetrics(
    monitoringMock,
    metricTimeFilter,
    );

    const metrics = filter === 'All' ? generalMetrics : monitoringMock[filter][metricTimeFilter];
    const rating = metrics?.consumerRating;
    const availability = metrics?.availability;
    const upstreamAvailability = metrics?.upstreamAvailability;

    return (
        <div className="w-full h-full xl:w-[600px] 2xl:w-[700px] flex flex-col">
            <DropDownFilter options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
            
            <div className="flex items-center gap-3 mb-8">
                <span className="text-slate-200 text-md">Consumer Rating:</span>
                {rating !== undefined && <StarRating rating={rating} />}
                <InfoIcon />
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

            <div className="grid grid-cols-2 gap-4">
                {availability !== undefined && (
                    <MetricCard title="Availability of my data product" percentage={availability} type="success" />
                )}
                {upstreamAvailability !== undefined && (
                    <MetricCard title="Availability of data products used by my data product" percentage={upstreamAvailability} type="danger" />
                )}
            </div>
        </div>
    );
}

function getGeneralMetrics(
    data: MonitoringData,
    period: Period,
): Metric {
    const values = Object.values(data).map(
        (dp) => dp[period],
    );

    const total = values.length;

    return {
        availability:
            values.reduce(
                (acc, item) => acc + item.availability,
                0,
            ) / total,

        consumerRating:
            values.reduce(
                (acc, item) => acc + item.consumerRating,
                0,
            ) / total,

        upstreamAvailability:
            values.reduce(
                (acc, item) => acc + item.upstreamAvailability,
                0,
            ) / total,
    };
}

