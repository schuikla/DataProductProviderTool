import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";
import { InfoIcon } from "./InfoIcon";

const SLATE_800 = '#1e293b';
const COLORS = ['#10b981', '#fbbf24', '#f43f5e', SLATE_800];

const CustomLegend = (props: any) => {
    const { payload } = props;

    return (
        <ul className="flex flex-col gap-1.5 w-full">
            {payload.map((entry: any, index: number) => (
                <li key={`item-${index}`} className="flex items-center justify-between text-[11px] sm:text-xs">
                    <div className="flex items-center gap-1.5">
                        <span
                            className="w-2 h-2 rounded-full block"
                            style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-slate-400 truncate max-w-[80px]" title={entry.value}>
                            {entry.value}
                        </span>
                    </div>
                    <span className="font-bold text-slate-200">
                        {Math.trunc(entry.payload.value)}%
                    </span>
                </li>
            ))}
        </ul>
    );
};

export function MetricPieChart({ data, title, infoText }: { data: { name: string, value: number }[], title: string, infoText?: string }) {
    return (
        <div className="bg-slate-900 border border-slate-800 rounded p-4 flex flex-col relative shadow-sm h-40 justify-between">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider text-center mb-1">
                {title}
            </span>

            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="30%"
                            cy="50%"
                            innerRadius={30}
                            outerRadius={38}
                            paddingAngle={2}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>

                        <Legend
                            content={<CustomLegend />}
                            layout="vertical"
                            verticalAlign="middle"
                            align="right"
                            wrapperStyle={{ width: '60%', right: 0 }}
                        />
                    </PieChart>
                </ResponsiveContainer>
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