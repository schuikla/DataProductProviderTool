import { useState } from "react";
import { sentRequestsMock } from "../../../mocks/requestsMock";
import type { DataProductSentRequest } from "../../../types/RequestsType";
import { RequestsBaseTable } from "../../RequestsBaseTable";
import { SentRequestModal } from "./SentRequestModal";

export function SentRequests() {
    const [requests, setRequests] = useState<DataProductSentRequest[]>(
        sentRequestsMock
    );
    const [selectedRequest, setSelectedRequest] = useState<DataProductSentRequest | null>(null);
    const [openNewRequestModal, setOpenNewRequestModal] = useState(false);

    return (
        <div className="flex-1 flex flex-col gap-4 w-full h-full min-w-[600px]">

            <div className="w-fit">
                <button
                    className="bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500/10 px-6 py-2 rounded text-sm font-semibold transition-colors"
                    onClick={() => {
                        setOpenNewRequestModal(true);
                    }}
                >
                    New Request
                </button>
            </div>

            <RequestsBaseTable
                requests={requests}
                isSent={true}
                onRowClick={(req) => setSelectedRequest(req as DataProductSentRequest)}
            />

            {selectedRequest && (
                <SentRequestModal
                    initialRequest={selectedRequest}
                    onClose={() => setSelectedRequest(null)}
                    onSave={(updatedRequest) => {
                        setRequests(requests.map(req => req.id === updatedRequest.id ? updatedRequest : req));
                        setSelectedRequest(null);
                    }}
                />
            )}

            {openNewRequestModal && (
                <SentRequestModal
                    initialRequest={{
                        id: String(requests.length + 1),
                        date: formatDate({ date: new Date() }),
                        type: "General Inquiry",
                        subject: "",
                        receiver: "",
                        message: "",
                        status: "Draft",
                    }}
                    onClose={() => setOpenNewRequestModal(false)}
                    onSave={(updatedRequest) => {
                        setRequests([...requests, updatedRequest]);
                        setOpenNewRequestModal(false);
                    }}
                />)}
        </div>
    );
}

const formatDate = ({ date }: { date: Date }) => {
    return [
        String(date.getDate()).padStart(2, "0"),
        String(date.getMonth() + 1).padStart(2, "0"),
        date.getFullYear(),
    ].join(".");
};