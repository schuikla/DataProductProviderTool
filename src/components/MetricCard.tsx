import { DonutChart } from "./DonutChart";
import { InfoIcon } from "./InfoIcon";

export function MetricCard({ title, percentage, infoText }: { title: string, percentage: number, infoText: string }) {
    const type = percentage >= 80 ? 'success' : percentage >= 40 ? 'warning' : 'danger';
    return (
        <div className="bg-slate-900 border border-slate-800 rounded p-4 flex flex-col items-center relative shadow-sm h-40 justify-between">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{title}</span>
            <div className="flex-1 flex items-center justify-center">
                <DonutChart
                    percentage={Math.trunc(percentage)}
                    colorClass={type === 'success' ? 'text-emerald-500' : type === 'danger' ? 'text-rose-500' : 'text-yellow-500'}
                    strokeColor={type === 'success' ? '#10b981' : type === 'danger' ? '#f43f5e' : '#fbbf24'}
                />
            </div>
            <div className="absolute bottom-2 right-2 group cursor-help">
                <InfoIcon />
                {infoText && (
                    <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-slate-800 text-slate-100 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10 text-center pointer-events-none">
                        {infoText}
                    </div>
                )}
            </div>
        </div>
    );
}

