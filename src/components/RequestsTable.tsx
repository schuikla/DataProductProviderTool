import { DataProductRequests } from "../mocks/DataProductRequests";
import { StatusBadge } from "./StatusBadge";

const FILTER_OPTIONS = DataProductRequests.reduce((options, req) => {
    if (!options.includes(req.dp)) {
        options.push(req.dp);
    }
    return options;
}, ['All']);

export function RequestsTable({ filter, setFilter }: { filter: string; setFilter: (filter: string) => void }) {
    return (
            <div className="flex-1 flex flex-col min-w-[600px]">

                {/* Tabel header (dropdown filter) */}
                <div className="mb-6 w-48">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-600 text-slate-200 text-sm rounded px-3 py-2 focus:outline-none focus:border-blue-500"
                    >
                        {FILTER_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>

                <h3 className="text-lg font-medium text-slate-100 mb-3">Requests</h3>

                {/* Tabel */}
                <div className="border border-slate-700 rounded-md overflow-hidden bg-slate-950">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead className="bg-slate-900 text-slate-200">
                            <tr>
                                <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-28">Date</th>
                                <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-40">Sender</th>
                                <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-36">Type</th>
                                <th className="px-4 py-3 font-semibold border-b border-r border-slate-700">Subject</th>
                                <th className="px-4 py-3 font-semibold border-b border-slate-700 w-32">Status</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-300">
                            {DataProductRequests.filter((req) => req.dp === filter || filter === 'All').map((req) => (
                                <tr key={req.id} className="hover:bg-slate-800/50 transition-colors">
                                    <td className="px-4 py-3 border-b border-r border-slate-700">{req.date}</td>
                                    <td className="px-4 py-3 border-b border-r border-slate-700">{req.sender}</td>
                                    <td className="px-4 py-3 border-b border-r border-slate-700">{req.type}</td>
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
            </div>
    );
}