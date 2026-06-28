import { useState } from "react";
import { StatusBadge } from "../../StatusBadge";
import type { DataProductSentRequest } from "../../../types/RequestsType";

export function SentRequestModal({
    initialRequest,
    onClose,
    onSave
}: {
    initialRequest: DataProductSentRequest;
    onClose: () => void;
    onSave: (request: DataProductSentRequest) => void
}) {
    const [request, setRequest] = useState<DataProductSentRequest>(initialRequest);

    const handleModalClick = (e: React.MouseEvent) => e.stopPropagation();

    const isEditable = request.status === "Draft";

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
                    <div className="text-slate-300 text-sm flex flex-col gap-3 w-full max-w-md">

                        <label className="flex items-center gap-2">
                            <span className="font-semibold text-slate-100 w-20 shrink-0">Subject:</span>
                            {isEditable ? (
                                <input
                                    type="text"
                                    value={request.subject}
                                    onChange={(e) => setRequest({ ...request, subject: e.target.value })}
                                    placeholder="Enter subject"
                                    className="flex-1 bg-slate-950 border border-slate-700 rounded px-3 py-1 text-slate-300 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            ) : (
                                <span className="flex-1 px-3 py-1 text-slate-300">{request.subject}</span>
                            )}
                        </label>

                        <label className="flex items-center gap-2">
                            <span className="font-semibold text-slate-100 w-20 shrink-0">Receiver:</span>
                            {isEditable ? (
                                <input
                                    type="text"
                                    value={request.receiver}
                                    onChange={(e) => setRequest({ ...request, receiver: e.target.value })}
                                    placeholder="Receiver name or DP"
                                    className="flex-1 bg-slate-950 border border-slate-700 rounded px-3 py-1 text-slate-300 focus:outline-none focus:border-blue-500 transition-colors"
                                />
                            ) : (
                                <span className="flex-1 px-3 py-1 text-slate-300">{request.receiver}</span>
                            )}
                        </label>

                        <p className="flex items-center gap-2">
                            <span className="font-semibold text-slate-100 w-20 shrink-0">Type:</span>
                            <span className="px-3 py-1">{request.type}</span>
                        </p>
                        <p className="flex items-center gap-2">
                            <span className="font-semibold text-slate-100 w-20 shrink-0">Date:</span>
                            <span className="px-3 py-1">{request.date}</span>
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white transition-colors ml-4"
                    >
                        ✕
                    </button>
                </div>

                <div className="p-6 flex flex-col gap-6">
                    <div>
                        {isEditable ? (
                            <textarea
                                value={request.message}
                                onChange={(e) => setRequest({ ...request, message: e.target.value })}
                                placeholder="Type your message here..."
                                className="w-full border border-slate-700 bg-slate-950 rounded-md p-4 min-h-[120px] text-slate-300 text-sm resize-none focus:outline-none focus:border-blue-500 transition-colors"
                            />
                        ) : (
                            <div className="w-full border border-slate-800 bg-slate-900 rounded-md p-4 min-h-[120px] text-slate-300 text-sm whitespace-pre-wrap">
                                {request.message}
                            </div>
                        )}
                    </div>

                    <div className="max-w-[120px] shrink-0">
                        <StatusBadge status={request.status} />
                    </div>
                </div>

                <div className="flex justify-start gap-3 p-6 border-t border-slate-800 bg-slate-900/50 rounded-b-lg">
                    {isEditable ? (
                        <>
                            <button
                                className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!request.message || !request.receiver || !request.subject}
                                onClick={() => onSave({ ...request, status: "Sent" })}
                            >
                                Send
                            </button>
                            <button
                                className="bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500/10 px-6 py-2 rounded text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={!request.subject && !request.receiver && !request.message}
                                onClick={() => onSave({ ...request, status: "Draft" })}
                            >
                                Save
                            </button>
                        </>
                    ) : (
                        <button
                            className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded text-sm font-semibold transition-colors"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}