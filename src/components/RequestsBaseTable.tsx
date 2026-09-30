import type { RequestsBaseTableProps } from "../types/RequestsType";
import { StatusBadge } from "./StatusBadge";

export function RequestsBaseTable({ requests, isSent, onRowClick }: RequestsBaseTableProps) {
    return (
        <div className="border border-slate-700 rounded-md overflow-hidden bg-slate-950">
            <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-slate-900 text-slate-200">
                    <tr>
                        <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-28">Date</th>
                        <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-40">
                            {isSent ? "Receiver" : "Sender"}
                        </th>
                        <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-36">Type</th>
                        <th className="px-4 py-3 font-semibold border-b border-r border-slate-700">Data Product</th>
                        <th className="px-4 py-3 font-semibold border-b border-r border-slate-700">Subject</th>
                        <th className="px-4 py-3 font-semibold border-b border-slate-700 w-32">Status</th>
                    </tr>
                </thead>
                <tbody className="text-slate-300">
                    {requests
                        .sort((a, b) => {
                            const [dayA, monthA, yearA] = a.date.split('.');
                            const [dayB, monthB, yearB] = b.date.split('.');

                            const formattedDateA = `${yearA}${monthA}${dayA}`;
                            const formattedDateB = `${yearB}${monthB}${dayB}`;

                            return formattedDateB.localeCompare(formattedDateA);
                        })
                        .map((req) => (
                            <tr
                                key={req.id}
                                onClick={() => onRowClick && onRowClick(req)}
                                className={`transition-colors ${onRowClick ? "hover:bg-slate-800/50 cursor-pointer" : ""}`}
                            >
                                <td className="px-4 py-3 border-b border-r border-slate-700">{req.date}</td>
                                <td className="px-4 py-3 border-b border-r border-slate-700">
                                    {isSent ? req.receiver : req.sender}
                                </td>
                                <td className="px-4 py-3 border-b border-r border-slate-700">{req.type}</td>
                                <td className="px-4 py-3 border-b border-r border-slate-700">
                                    {req.dp}
                                </td>
                                <td className="px-4 py-3 border-b border-r border-slate-700 truncate max-w-[300px]">
                                    {req.subject}
                                </td>
                                <td className="px-4 py-3 border-b border-slate-700">
                                    <StatusBadge status={req.status} />
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    );
}