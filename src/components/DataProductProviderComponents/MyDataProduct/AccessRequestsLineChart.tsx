import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { InfoIcon } from "../../InfoIcon";

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white border border-slate-200 p-3 rounded-lg shadow-xl flex flex-col gap-1 z-50 min-w-[130px]">
                <span className="text-slate-500 text-xs font-semibold uppercase border-b border-slate-100 pb-1 mb-1">
                    {label}
                </span>
                {payload.map((entry: any, index: number) => (
                    <div key={index} className="flex justify-between items-center gap-4">
                        <span style={{ color: entry.color }} className="text-xs font-medium">
                            {entry.name}
                        </span>
                        <span style={{ color: entry.color }} className="text-sm font-bold">
                            {entry.value}
                        </span>
                    </div>
                ))}
            </div>
        );
    }
    return null;
};

interface TimeSeriesData {
    label: string;
    value: number;
}

interface AccessRequestsLineChartProps {
    generalData: TimeSeriesData[];
    specificData?: TimeSeriesData[];
    specificName?: string;
    infoText?: string;
}

export function AccessRequestsLineChart({ generalData, specificData, specificName, infoText }: AccessRequestsLineChartProps) {
    const chartData = generalData.map((genItem, index) => {
        const dataPoint: any = {
            label: genItem.label,
            "Total Requests": genItem.value
        };

        if (specificData && specificData[index]) {
            dataPoint[specificName || "Specific Data Product"] = specificData[index].value;
        }

        return dataPoint;
    });

    const isComparing = !!specificData;

    return (
        <div className="bg-white border border-slate-200/90 rounded-xl p-5 flex flex-col items-center relative h-64 justify-between shadow-sm">
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider w-full text-left mb-4">
                Successful Access
            </span>

            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis
                            dataKey="label"
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            dy={10}
                        />
                        <YAxis
                            stroke="#64748b"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />

                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1.5 }} />
                        
                        <Line
                            type="monotone"
                            dataKey="Total Requests"
                            stroke={isComparing ? "#64748b" : "#7e22ce"}
                            strokeWidth={isComparing ? 2 : 3}
                            strokeDasharray={isComparing ? "5 5" : ""}
                            dot={false}
                            activeDot={{ r: isComparing ? 4 : 6, fill: isComparing ? "#64748b" : "#7e22ce" }}
                        />

                        {isComparing && (
                            <Line
                                type="monotone"
                                dataKey={specificName || "Specific Data Product"}
                                stroke="#7e22ce"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{ r: 6, fill: "#7e22ce", stroke: "#fff", strokeWidth: 2 }}
                            />
                        )}
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <div className="absolute top-4 right-4 group cursor-help">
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