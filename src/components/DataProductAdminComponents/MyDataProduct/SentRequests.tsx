import { useState, useEffect } from "react";
import type { DataProductSentRequest } from "../../../types/RequestsType";
import { RequestsBaseTable } from "../../RequestsBaseTable";
import { SentRequestModal } from "./SentRequestModal";
import { useAuth } from "../../../contexts/AuthContext";
import { Banner } from "../../Banner";
import { DropDownFilter } from "../../DropDownFilter";

export function SentRequests() {
    const { user } = useAuth();
    const [requests, setRequests] = useState<DataProductSentRequest[]>([]);
    const [filter, setFilter] = useState("All");
    const [selectedRequest, setSelectedRequest] = useState<DataProductSentRequest | null>(null);
    const [openNewRequestModal, setOpenNewRequestModal] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        fetch(`${API_URL}/sentRequests?sender=${user?.username}`)
            .then((res) => res.json())
            .then((data) => {
                setRequests(data);
                setIsLoading(false);
            })
            .catch((err) => console.error("Failed to load sent requests:", err));
    }, []);

    const handleUpdate = async (updatedRequest: DataProductSentRequest) => {
        try {
            const res = await fetch(`${API_URL}/sentRequests/${updatedRequest.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedRequest),
            });
            const data = await res.json();
            setRequests((prev) => prev.map((req) => req.id === data.id ? data : req));
            setSelectedRequest(null);
        } catch (error) {
            console.error("Failed to update request:", error);
        }
    };

    const handleCreate = async (newRequest: DataProductSentRequest) => {
        try {
            const res = await fetch(`${API_URL}/sentRequests`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newRequest),
            });
            const data = await res.json();
            setRequests((prev) => [...prev, data]);
            setOpenNewRequestModal(false);
        } catch (error) {
            console.error("Failed to create request:", error);
        }
    };

    const filterOptions = ["All", ...Array.from(new Set(requests.map(req => req.dp)))];
    const filteredRequests = requests.filter((req) => filter === 'All' || req.dp === filter);

    if (isLoading) return <div className="text-slate-500 p-4">Loading sent requests...</div>;

    return (
        <div className="flex-1 flex flex-col gap-4 w-full h-full min-w-[600px] max-w-6xl">
            <Banner>
                Here you can send general inquiries to other providers. All other request types have to be sent through the Data Shop. You can filter messages with the dropdown menu below.
            </Banner>

            <div className="w-fit">
                <DropDownFilter options={filterOptions} value={filter} onChange={setFilter} />
            </div>

            <div className="w-fit">
                <button
                    className="bg-transparent border border-purple-600 text-purple-700 hover:bg-purple-50 px-6 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm"
                    onClick={() => setOpenNewRequestModal(true)}
                >
                    New Request
                </button>
            </div>

            <RequestsBaseTable
                requests={filteredRequests}
                isSent={true}
                onRowClick={(req) => setSelectedRequest(req as DataProductSentRequest)}
            />

            {selectedRequest && (
                <SentRequestModal
                    initialRequest={selectedRequest}
                    onClose={() => setSelectedRequest(null)}
                    onSave={handleUpdate}
                />
            )}

            {openNewRequestModal && (
                <SentRequestModal
                    initialRequest={{
                        dp: "General",
                        id: String(Date.now()),
                        date: formatDate({ date: new Date() }),
                        type: "General Inquiry",
                        subject: "",
                        receiver: "",
                        sender: user?.username || "Unknown User",
                        message: "",
                        status: "Draft",
                    }}
                    onClose={() => setOpenNewRequestModal(false)}
                    onSave={handleCreate}
                />
            )}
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