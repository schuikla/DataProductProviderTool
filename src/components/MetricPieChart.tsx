import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const SLATE_800 = '#1e293b';
const COLORS = ['#10b981', '#fbbf24', '#f43f5e', SLATE_800]; 

export function MetricPieChart({data, title}: {data: { name: string, value: number }[], title: string}) {
    return (
        <div className="bg-white rounded p-4 flex flex-col items-center relative shadow-sm h-40 justify-between">
            <span className="text-slate-600 text-xs font-medium uppercase tracking-wider">
                {title}
            </span>
            
            <div className="flex-1 w-full flex items-center justify-center relative mt-2">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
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
                        <Tooltip
                            formatter={(value: any, name: any) => [`${Math.trunc(Number(value))}%`, name]}
                            contentStyle={{ borderRadius: '4px', fontSize: '12px', padding: '4px 8px' }}
                            itemStyle={{ color: SLATE_800 }}
                        />
                    </PieChart>
                </ResponsiveContainer>
                
            </div>
        </div>
    );
}