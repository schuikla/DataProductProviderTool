import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { InfoIcon } from "../../InfoIcon";

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-slate-950 border border-slate-800 p-3 rounded shadow-xl flex flex-col gap-1 z-50 min-w-[120px]">
                <span className="text-slate-400 text-xs font-semibold uppercase border-b border-slate-800 pb-1 mb-1">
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
    successful: number;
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
            "Total Requests": genItem.successful
        };

        if (specificData && specificData[index]) {
            dataPoint[specificName || "Specific DP"] = specificData[index].successful;
        }

        return dataPoint;
    });

    const isComparing = !!specificData;

    return (
        <div className="bg-slate-900 border border-slate-800 rounded p-4 flex flex-col items-center relative h-64 justify-between">
            <span className="text-slate-400 text-xs font-medium uppercase tracking-wider w-full text-left mb-4">
                Successful Access Requests
            </span>

            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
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

                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#334155', strokeWidth: 2 }} />
                        
                        <Line
                            type="monotone"
                            dataKey="Total Requests"
                            stroke={isComparing ? "#cbd5e1" : "#3b82f6"}
                            strokeWidth={isComparing ? 2 : 3}
                            strokeDasharray={isComparing ? "5 5" : ""}
                            dot={false}
                            activeDot={{ r: isComparing ? 4 : 6, fill: isComparing ? "#cbd5e1" : "#3b82f6" }}
                        />

                        {isComparing && (
                            <Line
                                type="monotone"
                                dataKey={specificName || "Specific DP"}
                                stroke="#3b82f6"
                                strokeWidth={3}
                                dot={false}
                                activeDot={{ r: 6, fill: "#3b82f6", stroke: "#fff", strokeWidth: 2 }}
                            />
                        )}
                    </LineChart>
                </ResponsiveContainer>
            </div>
            <div className="absolute top-2 right-2 group cursor-help">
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