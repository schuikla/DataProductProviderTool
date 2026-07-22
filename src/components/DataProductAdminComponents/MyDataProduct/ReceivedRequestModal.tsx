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
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div
                className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-lg shadow-xl flex flex-col"
                onClick={handleModalClick}
            >
                <div className="flex justify-between items-start p-6 border-b border-slate-800">
                    <div className="text-slate-300 text-sm space-y-1">
                        <p><span className="font-semibold text-slate-100">Subject:</span> {request.subject}</p>
                        <p><span className="font-semibold text-slate-100">Type:</span> {request.type}</p>
                        <p><span className="font-semibold text-slate-100">Sender:</span> {request.sender}</p>
                        <p><span className="font-semibold text-slate-100">Date:</span> {request.date}</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-6 flex flex-col gap-6">
                    {request.message && (
                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-semibold text-slate-200">
                                Message
                            </span>

                            <div className="rounded-lg border border-slate-700 bg-slate-800/50 p-4">
                                <p className="text-sm text-slate-300 whitespace-pre-wrap">
                                    {request.message}
                                </p>
                            </div>
                        </div>
                    )}

                    {isAcceptableRequest && (
                        <div className="flex flex-col gap-2">
                            <span className="text-sm font-semibold text-slate-200">Answer:</span>
                            <div className="flex gap-4 text-sm text-slate-300">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="decision"
                                        value="accept"
                                        checked={decision === "accept" || request.status === "Accepted"}
                                        onChange={() => setDecision("accept")}
                                        className="accent-blue-500"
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
                                        className="accent-blue-500"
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
                            className="w-full border border-slate-700 bg-slate-950 rounded-md p-4 min-h-[120px] text-slate-300 text-sm resize-none focus:outline-none focus:border-blue-500 transition-colors"
                        />
                    </div>

                    <div className="max-w-[120px] shrink-0">
                        <StatusBadge status={request.status} />
                    </div>
                </div>

                <div className="flex justify-start gap-3 p-6 border-t border-slate-800 bg-slate-900/50 rounded-b-lg">
                    <button
                        className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={(isAcceptableRequest && !decision) || isAnswered}
                        onClick={() => {
                            onSave({ ...request, response: replyMessage, status: !isAcceptableRequest ? "Answered" : decision === "accept" ? "Accepted" : "Rejected" });
                        }}
                    >
                        Send
                    </button>
                    <button
                        className="bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500/10 px-6 py-2 rounded text-sm font-semibold transition-colors"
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