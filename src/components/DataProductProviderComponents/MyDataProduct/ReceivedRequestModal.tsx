import { useState } from "react";
import { StatusBadge } from "../../StatusBadge";
import type { ReceivedRequestModalProps } from "../../../types/RequestsType";

export function ReceivedRequestModal({ request, onClose, onSave }: ReceivedRequestModalProps) {
    const [replyMessage, setReplyMessage] = useState(request.response || "");
    const [decision, setDecision] = useState<"accept" | "reject" | null>(() => {
        if (request.status === "Accepted") return "accept";
        if (request.status === "Rejected") return "reject";
        return null;
    });

    const isAccessRequest = request.type === "Access Request";
    const isPublicationRequest = request.type === "Publication Approval Request";
    const isUpdateRequest = request.type === "Update Approval Request";
    const isAcceptableRequest = isAccessRequest || isPublicationRequest || isUpdateRequest;

    const isAnswered = request.status === "Answered" || request.status === "Accepted" || request.status === "Rejected";

    const handleModalClick = (e: React.MouseEvent) => e.stopPropagation();

    return (
        <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div
                className="bg-white border border-slate-200 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col"
                onClick={handleModalClick}
            >
                <div className="flex justify-between items-start p-6 border-b border-slate-100">
                    <div className="text-slate-600 text-sm space-y-1">
                        <p><span className="font-bold text-slate-800">Subject:</span> {request.subject}</p>
                        <p><span className="font-bold text-slate-800">Data Product:</span> {request.dp}</p>
                        <p><span className="font-bold text-slate-800">Type:</span> {request.type}</p>
                        <p><span className="font-bold text-slate-800">Sender:</span> {request.sender}</p>
                        <p><span className="font-bold text-slate-800">Date:</span> {request.date}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-700 transition-colors text-lg font-bold"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-6 flex flex-col gap-6">
                    {request.message && (
                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-bold text-slate-800">
                                Message
                            </span>

                            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm">
                                <p className="text-sm text-slate-700 whitespace-pre-wrap">
                                    {request.message}
                                </p>
                            </div>
                        </div>
                    )}

                    {isAcceptableRequest && (
                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-bold text-slate-800">Answer:</span>
                            <div className="flex gap-4 text-sm text-slate-700 font-medium">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="decision"
                                        value="accept"
                                        checked={decision === "accept" || request.status === "Accepted"}
                                        onChange={() => setDecision("accept")}
                                        className="accent-purple-600"
                                    />
                                    Accept
                                </label>
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="decision"
                                        value="reject"
                                        checked={decision === "reject" || request.status === "Rejected"}
                                        onChange={() => setDecision("reject")}
                                        className="accent-purple-600"
                                    />
                                    Reject
                                </label>
                            </div>
                        </div>
                    )}

                    <div>
                        <textarea
                            value={replyMessage}
                            disabled={isAnswered}
                            onChange={(e) => setReplyMessage(e.target.value)}
                            placeholder="Type your response here..."
                            className="w-full border border-slate-300 bg-white rounded-xl p-4 min-h-[120px] text-slate-800 text-sm resize-none focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all shadow-sm disabled:bg-slate-50 disabled:text-slate-500"
                        />
                    </div>

                    <div className="max-w-[120px] shrink-0">
                        <StatusBadge status={request.status} />
                    </div>
                </div>

                <div className="flex justify-start gap-3 p-6 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
                    <button
                        className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                        disabled={(isAcceptableRequest && !decision) || isAnswered}
                        onClick={() => {
                            onSave({ ...request, response: replyMessage, status: !isAcceptableRequest ? "Answered" : decision === "accept" ? "Accepted" : "Rejected" });
                        }}
                    >
                        Send
                    </button>
                    <button
                        className="bg-transparent border border-purple-600 text-purple-700 hover:bg-purple-50 px-6 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={() => {
                            onSave({ ...request, response: replyMessage, status: "Draft" });
                        }}
                        disabled={isAnswered}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}