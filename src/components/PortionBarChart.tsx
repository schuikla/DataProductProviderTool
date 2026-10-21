import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-white border border-slate-200 p-3 rounded-lg shadow-xl flex flex-col gap-1 z-50">
                <span className="text-slate-500 text-xs font-semibold uppercase">{data.name}</span>
                <span className="text-slate-800 text-sm font-bold">Total: {data.total}</span>
                <span className="text-emerald-600 text-sm font-semibold">Successful: {data.successful}</span>
            </div>
        );
    }
    return null;
};

export function PortionBarChart({title, chartData}: {title: string, chartData: {name: string, successful: number, total: number}[]}) {
    const processedData = chartData.map(item => {
        const successful = Math.round(item.successful);
        const total = Math.round(item.total);
        const emptySpace = Math.max(0, total - successful);

        return {
            name: item.name,
            successful,
            total,
            emptySpace
        };
    });

    return (
        <div className="bg-white border border-slate-200/90 rounded-xl p-4 flex flex-col items-center relative shadow-sm h-64 justify-between hover:shadow-md transition-shadow">
            <span className="text-slate-600 text-xs font-bold uppercase tracking-wider w-full text-center mb-4">
                {title}
            </span>
            
            <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={processedData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        
                        <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                        
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc', opacity: 0.8 }} />

                        <Bar 
                            dataKey="successful" 
                            stackId="a" 
                            fill="#059669" 
                            maxBarSize={60} 
                            radius={[0, 0, 4, 4]} 
                        />
                        
                        <Bar 
                            dataKey="emptySpace" 
                            stackId="a" 
                            fill="transparent" 
                            stroke="#cbd5e1" 
                            strokeDasharray="4 4" 
                            maxBarSize={60} 
                            radius={[4, 4, 0, 0]} 
                        />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}