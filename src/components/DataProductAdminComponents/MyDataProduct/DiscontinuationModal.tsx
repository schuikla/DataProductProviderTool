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
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-lg shadow-xl flex flex-col" onClick={handleModalClick}>
                
                <div className="flex justify-between items-start p-6 border-b border-slate-800">
                    <div className="text-slate-300 text-sm space-y-1">
                        <p><span className="font-semibold text-slate-100">Subject:</span> Notice of Discontinuation of {dpName}</p>
                        <p><span className="font-semibold text-slate-100">Type:</span> Discontinuation Notice</p>
                        <p><span className="font-semibold text-slate-100">Receiver:</span> {receivers}</p>
                        <p><span className="font-semibold text-slate-100">Date:</span> {formattedDate}</p>
                    </div>
                    <button onClick={onClose} disabled={isSubmitting} className="text-slate-400 hover:text-white transition-colors disabled:opacity-50">✕</button>
                </div>

                <div className="p-6 flex flex-col gap-4">
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Message Text"
                        disabled={isSubmitting}
                        className="w-full border border-slate-700 bg-slate-950 rounded-md p-4 min-h-[160px] text-slate-300 text-sm resize-none focus:outline-none focus:border-blue-500 transition-colors disabled:opacity-50"
                    />
                </div>

                <div className="flex justify-start gap-3 p-6 border-t border-slate-800 bg-slate-900/50 rounded-b-lg">
                    <button
                        className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={!message.trim() || isSubmitting}
                        onClick={() => handleAction(false)}
                    >
                        {isSubmitting ? "Sending..." : "Send"}
                    </button>
                    <button
                        className="bg-transparent border border-blue-500 text-blue-500 hover:bg-blue-500/10 px-6 py-2 rounded text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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