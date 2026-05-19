import { useState } from "react";
import { RequestsTable } from "./RequestsTable";
import { GeneralDataProductStartRating } from "../mocks/DataProductRatings";
import { StarRating } from "./StarRating";
import { MetricCard } from "./MetricCard";
import { InfoIcon } from "./InfoIcon";

export function OperationTabContent() {
    const [filter, setFilter] = useState("All");
    const [metricTimeFilter, setMetricTimeFilter] = useState("Today");

    return (
        <div className="flex flex-col xl:flex-row gap-8 w-full h-full">
            <RequestsTable filter={filter} setFilter={setFilter} />
            <MonitoringContainer metricTimeFilter={metricTimeFilter} setMetricTimeFilter={setMetricTimeFilter} />
        </div>
    );
}

function MonitoringContainer({ metricTimeFilter, setMetricTimeFilter }: { metricTimeFilter: string, setMetricTimeFilter: (value: string) => void }) {
    const rating = GeneralDataProductStartRating.rating;
    
    return (
        <div className="w-full xl:w-[450px] 2xl:w-[500px] flex flex-col">
            <h3 className="text-lg font-medium text-slate-100 mb-6">Monitoring</h3>

            <div className="flex items-center gap-3 mb-8">
                <span className="text-slate-200 text-sm">Consumer Rating:</span>
                {rating !== undefined && <StarRating rating={rating} />}
                <InfoIcon />
            </div>

            <div className="flex items-center justify-between mb-4">
                <span className="text-slate-200 text-sm">Metrics:</span>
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
