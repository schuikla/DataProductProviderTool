import { useState } from "react";

interface DiscontinuationModalProps {
    dpName: string;
    receivers: string;
    onClose: () => void;
    onSave: (message: string, isDraft: boolean) => Promise<void>; 
}

export function DiscontinuationModal({ dpName, receivers, onClose, onSave }: DiscontinuationModalProps) {
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const date = new Date();
    const formattedDate = `${String(date.getDate()).padStart(2, "0")}.${String(date.getMonth() + 1).padStart(2, "0")}.${date.getFullYear()}`;

    const handleModalClick = (e: React.MouseEvent) => e.stopPropagation();

    const handleAction = async (isDraft: boolean) => {
        setIsSubmitting(true);
        try {
            await onSave(message, isDraft);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white border border-slate-200 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col" onClick={handleModalClick}>
                
                <div className="flex justify-between items-start p-6 border-b border-slate-100">
                    <div className="text-slate-600 text-sm space-y-1">
                        <p><span className="font-bold text-slate-800">Subject:</span> Notice of Discontinuation of {dpName}</p>
                        <p><span className="font-bold text-slate-800">Type:</span> Discontinuation Notice</p>
                        <p><span className="font-bold text-slate-800">Receiver:</span> {receivers}</p>
                        <p><span className="font-bold text-slate-800">Date:</span> {formattedDate}</p>
                    </div>
                    <button onClick={onClose} disabled={isSubmitting} className="text-slate-400 hover:text-slate-700 transition-colors disabled:opacity-50 text-lg font-bold">✕</button>
                </div>

                <div className="p-6 flex flex-col gap-4">
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Message Text"
                        disabled={isSubmitting}
                        className="w-full border border-slate-300 bg-white rounded-xl p-4 min-h-[160px] text-slate-800 text-sm resize-none focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all shadow-sm disabled:opacity-50"
                    />
                </div>

                <div className="flex justify-start gap-3 p-6 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
                    <button
                        className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                        disabled={!message.trim() || isSubmitting}
                        onClick={() => handleAction(false)}
                    >
                        {isSubmitting ? "Sending..." : "Send"}
                    </button>
                    <button
                        className="bg-transparent border border-purple-600 text-purple-700 hover:bg-purple-50 px-6 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                        disabled={isSubmitting}
                        onClick={() => handleAction(true)}
                    >
                        Save
                    </button>
                </div>
            </div>
        </div>
    );
}