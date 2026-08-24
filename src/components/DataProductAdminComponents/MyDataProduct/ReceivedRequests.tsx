import { useState, useEffect } from "react";
import { DropDownFilter } from "../../DropDownFilter";
import { ReceivedRequestModal } from "./ReceivedRequestModal";
import type { DataProductReceivedRequest } from "../../../types/RequestsType";
import { RequestsBaseTable } from "../../RequestsBaseTable";
import { useAuth } from "../../../contexts/AuthContext";
import { Banner } from "../../Banner";

export function ReceivedRequests() {
    const { user } = useAuth();
    const [filter, setFilter] = useState("All");
    const [requests, setRequests] = useState<DataProductReceivedRequest[]>([]);
    const [selectedRequest, setSelectedRequest] = useState<DataProductReceivedRequest | null>(null);
    const API_URL = import.meta.env.VITE_API_URL;

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_URL}/receivedRequests?receiver=${user?.username}`)
            .then(res => res.json())
            .then(data => {
                const formattedData = data.map((req: DataProductReceivedRequest) => ({
                    ...req,
                    response: req.response || ""
                }));
                setRequests(formattedData);
                setIsLoading(false);
            })
            .catch(err => console.error("Failed to fetch requests:", err));
    }, []);

   const syncDataProductStatus = async (request: DataProductReceivedRequest) => {
        try {
            const res = await fetch(`${API_URL}/dataProducts`);
            const dps = await res.json();

            const targetDP = dps.find((dp: any) => dp.name === request.dp);

            if (targetDP) {
                const versionMatch = request.subject.match(/v(\d+)|Version (\d+)/i);
                const targetVersionNumber = versionMatch ? (versionMatch[1] || versionMatch[2]) : null;

                const updatedVersions = targetDP.versions.map((v: any) => {
                    const isTargetVersion = targetVersionNumber ? v.versionNumber === targetVersionNumber : true;
                    
                    console.log(`Request subject: ${request.status}`);
                    console.log(`Checking version ${v.versionNumber} against target version ${targetVersionNumber}: ${isTargetVersion}`);
                    if (isTargetVersion && v.deployment.requestStatus === "Pending") {
                        return {
                            ...v,
                            deployment: {
                                ...v.deployment,
                                requestStatus: request.status 
                            }
                        };
                    }
                    return v;
                });

                const updatedDP = { ...targetDP, versions: updatedVersions };

                await fetch(`${API_URL}/dataProducts/${targetDP.id}`, {
                    method: "PUT",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(updatedDP)
                });
            }
        } catch (error) {
            console.error("Failed to sync Data Product status:", error);
        }
    };

    const handleSaveRequest = async (updatedReq: DataProductReceivedRequest) => {
        try {
            const response = await fetch(`${API_URL}/receivedRequests/${updatedReq.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedReq),
            });

            if (response.ok) {
                const savedReq = await response.json();
                
                setRequests((prev) => prev.map((req) => req.id === savedReq.id ? savedReq : req));
                setSelectedRequest(null);

                console.log(`Request ${savedReq.id} updated with status: ${savedReq.status}`);

                if (savedReq.status === "Accepted" || savedReq.status === "Rejected") {
                    await syncDataProductStatus(savedReq);
                }
            }
        } catch (error) {
            console.error("Failed to update request:", error);
        }
    };

    const filterOptions = ["All", ...Array.from(new Set(requests.map(req => req.dp)))];
    const filteredRequests = requests.filter((req) => filter === 'All' || req.dp === filter);

    if (isLoading) {
        return <div className="text-slate-400 p-4">Loading requests...</div>;
    }

    return (
        <div className="flex-1 flex flex-col gap-4 w-full h-full min-w-[600px]">
            <Banner>
                Here, you receive messages from consumers and other providers. You can find a description of the different types of requests in the operations tab. Click on a received message to read and answer it. If it is an access request, update approval request, or publish approval request, you also have to specify whether you accept or reject the request. You can filter messages with the dropdown menu below.
            </Banner>

            <div className="w-fit">
                <DropDownFilter options={filterOptions} value={filter} onChange={setFilter} />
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
                    onSave={handleSaveRequest}
                />
            )}
        </div>
    );
}