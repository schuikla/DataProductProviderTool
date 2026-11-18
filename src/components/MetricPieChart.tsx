import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { InfoIcon } from "./InfoIcon";

const COLORS = ['#059669', '#d97706', '#6366f1', '#94a3b8'];

export function MetricPieChart({ 
    data, 
    title, 
    infoText 
}: { 
    data: { name: string, value: number }[], 
    title: string, 
    infoText?: string 
}) {
    return (
        <div className="bg-white border border-slate-200/90 rounded-xl p-4 flex flex-col relative shadow-sm h-40 justify-between hover:shadow-md transition-shadow">
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider text-center mb-1 pr-4">
                {title}
            </span>

            <div className="flex-1 w-full flex items-center justify-between gap-3 min-w-0">
                
                <div className="w-20 h-20 shrink-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                cx="50%"
                                cy="50%"
                                innerRadius={28}
                                outerRadius={36}
                                paddingAngle={2}
                                dataKey="value"
                                stroke="none"
                            >
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <ul className="flex flex-col gap-1.5 flex-1 min-w-0">
                    {data.map((entry, index) => (
                        <li key={`item-${index}`} className="flex items-center justify-between gap-2 text-[11px] sm:text-xs">
                            <div className="flex items-center gap-1.5 min-w-0">
                                <span
                                    className="w-2 h-2 rounded-full shrink-0"
                                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                />
                                <span className="text-slate-600 truncate" title={entry.name}>
                                    {entry.name}
                                </span>
                            </div>
                            <span className="font-bold text-slate-800 shrink-0">
                                {Math.trunc(entry.value)}%
                            </span>
                        </li>
                    ))}
                </ul>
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