import { useState } from "react";
import { receivedRequestsMock } from "../../../mocks/requestsMock";
import { DropDownFilter } from "../../DropDownFilter";
import { ReceivedRequestModal } from "./ReceivedRequestModal";
import type { DataProductReceivedRequest } from "../../../types/RequestsType";
import { RequestsBaseTable } from "../../RequestsBaseTable";

const FILTER_OPTIONS = ["All", ...Array.from(new Set(receivedRequestsMock.map(req => req.dp)))];

export function ReceivedRequests() {
    const [filter, setFilter] = useState("All");
    
    const [requests, setRequests] = useState<DataProductReceivedRequest[]>(
        receivedRequestsMock.map((req) => ({ ...req, response: "" }))
    );
    const [selectedRequest, setSelectedRequest] = useState<DataProductReceivedRequest | null>(null);

    const filteredRequests = requests.filter((req) => filter === 'All' || req.dp === filter);

    return (
        <div className="flex-1 flex flex-col gap-4 w-full h-full min-w-[600px]">
            
            <div className="w-fit">
                <DropDownFilter options={FILTER_OPTIONS} value={filter} onChange={setFilter} />
            </div>

            <RequestsBaseTable 
                requests={filteredRequests} 
                isSent={false} 
                onRowClick={(req) => setSelectedRequest(req as DataProductReceivedRequest)}
            />

            {selectedRequest && (
                <ReceivedRequestModal
                    request={selectedRequest}
                    onClose={() => setSelectedRequest(null)}
                    onSave={(updatedReq: DataProductReceivedRequest) => {
                        setRequests((prev) => prev.map((req) => req.id === updatedReq.id ? updatedReq : req));
                        setSelectedRequest(null);
                    }}
                />
            )}
        </div>
    );
}