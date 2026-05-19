import { useState } from "react";
import { GeneralDataProductStartRating } from "../mocks/DataProductRatings";
import { StarRating } from "./StarRating";
import { MetricCard } from "./MetricCard";
import { InfoIcon } from "./InfoIcon";

export function OperationTabContent() {
    return (
        <div className="flex flex-col xl:flex-row gap-8 w-full h-full">
            <span className="text-slate-200 text-sm mb-4">Operation area explanation.
            </span>
        </div>
    );
}

export function MonitoringContent() {
    const [metricTimeFilter, setMetricTimeFilter] = useState("Today");

    const rating = GeneralDataProductStartRating.rating;

    return (
        <div className="w-full h-full xl:w-[600px] 2xl:w-[700px] flex flex-col">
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
                        onChange={(e) => setMetricTimeFilter(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-600 text-slate-200 text-sm rounded px-3 py-1 focus:outline-none focus:border-blue-500"
                    >
                        <option value="Today">Today</option>
                        <option value="Week">Week</option>
                        <option value="Month">Month</option>
                        <option value="Year">Year</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <MetricCard title="Availability of my data product" percentage={80} type="success" />
                <MetricCard title="Availability of data products used by my data product" percentage={35} type="danger" />
                <MetricCard title="Other metrics" percentage={50} type="warning" />
                <MetricCard title="Other metrics" percentage={35} type="danger" />
            </div>
        </div>
    );
}
