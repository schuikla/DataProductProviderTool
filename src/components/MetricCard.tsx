import { DonutChart } from "./DonutChart";
import { InfoIcon } from "./InfoIcon";

export function MetricCard({ title, percentage, infoText }: { title: string, percentage: number, infoText: string }) {
    const type = percentage >= 80 ? 'success' : percentage >= 40 ? 'warning' : 'danger';
    return (
        <div className="bg-white border border-slate-200/90 rounded-xl p-4 flex flex-col items-center relative shadow-sm h-40 justify-between hover:shadow-md transition-shadow">
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider text-center">{title}</span>
            <div className="flex-1 flex items-center justify-center mt-2">
                <DonutChart
                    percentage={Math.trunc(percentage)}
                    colorClass={type === 'success' ? 'text-emerald-600' : type === 'danger' ? 'text-rose-600' : 'text-amber-600'}
                    strokeColor={type === 'success' ? '#059669' : type === 'danger' ? '#e11d48' : '#d97706'}
                />
            </div>
            <div className="absolute top-3 right-3 group cursor-help">
                <InfoIcon />
                {infoText && (
                    <div className="absolute bottom-full right-0 mb-2 w-56 p-3 bg-white text-slate-700 text-xs leading-relaxed rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-20 text-left pointer-events-none">
                        {infoText}
                    </div>
                )}
            </div>
        </div>
    );
}