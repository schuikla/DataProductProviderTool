import type { RequestsBaseTableProps } from "../types/RequestsType";
import { StatusBadge } from "./StatusBadge";

export function RequestsBaseTable({ requests, isSent, onRowClick }: RequestsBaseTableProps) {
    return (
        <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
            <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-slate-50 text-slate-700 border-b border-slate-200">
                    <tr>
                        <th className="px-4 py-3 font-bold border-r border-slate-200 w-28">Date</th>
                        <th className="px-4 py-3 font-bold border-r border-slate-200 w-40">
                            {isSent ? "Receiver" : "Sender"}
                        </th>
                        <th className="px-4 py-3 font-bold border-r border-slate-200 w-36">Type</th>
                        <th className="px-4 py-3 font-bold border-r border-slate-200">Data Product</th>
                        <th className="px-4 py-3 font-bold border-r border-slate-200">Subject</th>
                        <th className="px-4 py-3 font-bold w-32">Status</th>
                    </tr>
                </thead>
                <tbody className="text-slate-600 divide-y divide-slate-100">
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
                                className={`transition-colors ${onRowClick ? "hover:bg-purple-50/50 cursor-pointer" : ""}`}
                            >
                                <td className="px-4 py-3 border-r border-slate-100 font-medium">{req.date}</td>
                                <td className="px-4 py-3 border-r border-slate-100">
                                    {isSent ? req.receiver : req.sender}
                                </td>
                                <td className="px-4 py-3 border-r border-slate-100">{req.type}</td>
                                <td className="px-4 py-3 border-r border-slate-100 font-medium text-slate-800">
                                    {req.dp}
                                </td>
                                <td className="px-4 py-3 border-r border-slate-100 truncate max-w-[300px]">
                                    {req.subject}
                                </td>
                                <td className="px-4 py-3">
                                    <StatusBadge status={req.status} />
                                </td>
                            </tr>
                        ))}
                </tbody>
            </table>
        </div>
    );
}