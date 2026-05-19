import { useState } from "react";
import { RequestsTable } from "./RequestsTable";
import { GeneralDataProductStartRating } from "../mocks/DataProductRatings";

function StarRating() {
    if(GeneralDataProductStartRating.rating === 5) {
        return (
            <div className="flex gap-1 text-emerald-500">
                {[1, 2, 3, 4, 5].map((star) => (
                    <StarFilled key={star} />
                ))}
            </div>
        );
    } else if (GeneralDataProductStartRating.rating >= 4.5) {
        return (
            <div className="flex gap-1 text-emerald-500">
                {[1, 2, 3, 4].map((star) => (
                    <StarFilled key={star} />
                ))}
                <StarHalfFilled key="half" />
            </div>
        );
    } else if (GeneralDataProductStartRating.rating >= 4) {
        return (
            <div className="flex gap-1 text-emerald-500">
                {[1, 2, 3, 4].map((star) => (
                    <StarFilled key={star} />
                ))}
                <StarEmpty key="empty" />
            </div>
        );
    } else if(GeneralDataProductStartRating.rating >= 3.5) {
        return (
            <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3].map((star) => (
                    <StarFilled key={star} />
                ))}
                <StarHalfFilled key="half" />
                <StarEmpty key="empty" />
            </div>
        );
    }
    else if (GeneralDataProductStartRating.rating >= 3) {
        return (
            <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3].map((star) => (
                    <StarFilled key={star} />
                ))}
                {[4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else if (GeneralDataProductStartRating.rating >= 2.5) 
        return (
            <div className="flex gap-1 text-yellow-500">
                {[1, 2].map((star) => (
                    <StarFilled key={star} />
                ))}
                <StarHalfFilled key="half" />
                {[4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
     else if (GeneralDataProductStartRating.rating >= 2) {
        return (
            <div className="flex gap-1 text-rose-500">
                {[1, 2].map((star) => (
                    <StarFilled key={star} />
                ))}
                {[3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else if (GeneralDataProductStartRating.rating >= 1.5) {
        return (
            <div className="flex gap-1 text-rose-500">
                <StarFilled key={1} />
                <StarHalfFilled key="half" />
                {[3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else if (GeneralDataProductStartRating.rating >= 1) {
        return (
            <div className="flex gap-1 text-rose-500">
                <StarFilled key={1} />
                {[2, 3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else if (GeneralDataProductStartRating.rating >= 0.5) {
        return (
            <div className="flex gap-1 text-rose-500">
                <StarHalfFilled key="half" />
                {[2, 3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    } else {
        return (
            <div className="flex gap-1 text-slate-300">
                {[1, 2, 3, 4, 5].map((star) => (
                    <StarEmpty key={star} />
                ))}
            </div>
        );
    }
}

function StarEmpty({ key }: { key: string | number }) {
    return (
        <svg key={key} className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
    )
}


function StarFilled({ key }: { key: string | number }) {
    return (
        <svg
            key={key}
            className="w-6 h-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
    )
}

function StarHalfFilled({ key }: { key: string | number }) {
    return (
        <svg
            key={key}
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
        >
            <defs>
                <linearGradient id="halfFill">
                    <stop offset="50%" stopColor="currentColor" />
                    <stop offset="50%" stopColor="transparent" stopOpacity="1" />
                </linearGradient>
            </defs>

            <path
                fill="url(#halfFill)"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
            />
        </svg>
    )
}

function InfoIcon() {
    return (
        <button className="text-blue-500 hover:text-blue-400 transition-colors" title="More information">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
        </button>
    );
}

function DonutChart({ percentage, colorClass, strokeColor }: { percentage: number, colorClass: string, strokeColor: string }) {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative flex items-center justify-center">
            <svg className="transform -rotate-90 w-24 h-24">
                <circle cx="48" cy="48" r={radius} stroke="currentColor" strokeWidth="8" fill="transparent" className="text-slate-200" />
                <circle
                    cx="48" cy="48" r={radius}
                    stroke={strokeColor}
                    strokeWidth="8" fill="transparent"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-in-out"
                />
            </svg>
            <span className={`absolute text-sm font-bold ${colorClass}`}>{percentage}%</span>
        </div>
    );
}

function MetricCard({ title, percentage, type }: { title: string, percentage: number, type: 'success' | 'danger' | 'warning' }) {

    return (
        <div className="bg-white rounded p-4 flex flex-col items-center relative shadow-sm h-40 justify-between">
            <span className="text-slate-600 text-xs font-medium uppercase tracking-wider">{title}</span>
            <div className="flex-1 flex items-center justify-center">
                <DonutChart
                    percentage={percentage}
                    colorClass={type === 'success' ? 'text-emerald-500' : type === 'danger' ? 'text-rose-500' : 'text-yellow-500'}
                    strokeColor={type === 'success' ? '#10b981' : type === 'danger' ? '#f43f5e' : '#fbbf24'}
                />
            </div>
            <div className="absolute bottom-2 right-2">
                <InfoIcon />
            </div>
        </div>
    );
}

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

export function MonitoringContainer({ metricTimeFilter, setMetricTimeFilter }: { metricTimeFilter: string, setMetricTimeFilter: (value: string) => void }) {
    return (
        <div className="w-full xl:w-[450px] 2xl:w-[500px] flex flex-col">
            <h3 className="text-lg font-medium text-slate-100 mb-6">Monitoring</h3>

            <div className="flex items-center gap-3 mb-8">
                <span className="text-slate-200 text-sm">Consumer Rating:</span>
                <StarRating />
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
