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
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={onClose}
        >
            <div
                className="bg-white border border-slate-200 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col"
                onClick={handleModalClick}
            >
                <div className="flex justify-between items-start p-6 border-b border-slate-100">
                    <div className="text-slate-600 text-sm flex flex-col gap-3 w-full max-w-md">

                        <label className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 w-20 shrink-0">Subject:</span>
                            {isEditable ? (
                                <input
                                    type="text"
                                    value={request.subject}
                                    onChange={(e) => setRequest({ ...request, subject: e.target.value })}
                                    placeholder="Enter subject"
                                    className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-slate-800 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all shadow-sm"
                                />
                            ) : (
                                <span className="flex-1 px-3 py-1 text-slate-800 font-medium">{request.subject}</span>
                            )}
                        </label>

                        <label className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 w-20 shrink-0">Receiver:</span>
                            {isEditable ? (
                                <input
                                    type="text"
                                    value={request.receiver}
                                    onChange={(e) => setRequest({ ...request, receiver: e.target.value })}
                                    placeholder="Receiver name or Data Product"
                                    className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-slate-800 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all shadow-sm"
                                />
                            ) : (
                                <span className="flex-1 px-3 py-1 text-slate-800 font-medium">{request.receiver}</span>
                            )}
                        </label>

                        <p className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 w-20 shrink-0">Data Product:</span>
                            <span className="px-3 py-1 text-slate-700">{request.dp}</span>
                        </p>
                        <p className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 w-20 shrink-0">Type:</span>
                            <span className="px-3 py-1 text-slate-700">{request.type}</span>
                        </p>
                        <p className="flex items-center gap-2">
                            <span className="font-bold text-slate-800 w-20 shrink-0">Date:</span>
                            <span className="px-3 py-1 text-slate-700">{request.date}</span>
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-700 transition-colors ml-4 text-lg font-bold"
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
                                className="w-full border border-slate-300 bg-white rounded-xl p-4 min-h-[120px] text-slate-800 text-sm resize-none focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all shadow-sm"
                            />
                        ) : (
                            <div className="w-full border border-slate-200 bg-slate-50 rounded-xl p-4 min-h-[120px] text-slate-700 text-sm whitespace-pre-wrap">
                                {request.message}
                            </div>
                        )}
                    </div>

                    <div className="max-w-[120px] shrink-0">
                        <StatusBadge status={request.status} />
                    </div>
                </div>

                <div className="flex justify-start gap-3 p-6 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
                    {isEditable ? (
                        <>
                            <button
                                className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                                disabled={!request.message || !request.receiver || !request.subject}
                                onClick={() => onSave({ ...request, status: "Sent" })}
                            >
                                Send
                            </button>
                            <button
                                className="bg-transparent border border-purple-600 text-purple-700 hover:bg-purple-50 px-6 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                                disabled={!request.subject && !request.receiver && !request.message}
                                onClick={() => onSave({ ...request, status: "Draft" })}
                            >
                                Save
                            </button>
                        </>
                    ) : (
                        <button
                            className="bg-slate-700 hover:bg-slate-800 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors shadow-sm"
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