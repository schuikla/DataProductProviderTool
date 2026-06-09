import { useEffect, useState } from "react";
import { requestsMock } from "../mocks/requestsMock";
import { StatusBadge } from "./StatusBadge";
import { DropDownFilter } from "./DropDownFilter";
import type { DataProductRequest } from "../types/RequestsType";
import { RequestModal } from "./RequestModal";

const FILTER_OPTIONS = requestsMock.reduce((options, req) => {
    if (!options.includes(req.dp)) {
        options.push(req.dp);
    }
    return options;
}, ['All']);

export function RequestsTable() {
    const [filter, setFilter] = useState("All");
    const [requests, setRequests] = useState<DataProductRequest[]>(requestsMock.map((req) => ({...req, response: ""})));
    
    const [selectedRequest, setSelectedRequest] = useState<DataProductRequest | null>(null);

    return (
        <div className="flex-1 flex flex-col w-full h-full min-w-[600px]">

            <DropDownFilter options={FILTER_OPTIONS} value={filter} onChange={setFilter} />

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
                        {requests.filter((req) => req.dp === filter || filter === 'All').map((req) => (
                            <tr key={req.id} onClick={() => setSelectedRequest(req)} className="hover:bg-slate-800/50 transition-colors cursor-pointer">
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

            {selectedRequest && (
                <RequestModal 
                    request={selectedRequest} 
                    onClose={() => setSelectedRequest(null)} 
                    onSave={(updatedReq) => {
                        setRequests((prevRequests) => prevRequests.map((req) => req.id === updatedReq.id ? updatedReq : req));
                        setSelectedRequest(null);
                    }}
                        
                />
            )}
        </div>
    );
}