import type { DeploymentStatus } from "../types/DataProductType";
import type { ReceivedRequestStatus, SentRequestStatus, } from "../types/RequestsType";

export function StatusBadge({ status }: { status: ReceivedRequestStatus | SentRequestStatus | DeploymentStatus }) {
    return (
        <span className={`px-2.5 py-1 rounded-md text-xs font-semibold ${StatusToColor(status)}`}>
            {status}
        </span>
    )
}

function StatusToColor(status: ReceivedRequestStatus | SentRequestStatus | DeploymentStatus) {
    const STATUS_COLORS: Record<ReceivedRequestStatus | SentRequestStatus | DeploymentStatus, string> = {
        'Pending': 'bg-amber-100 text-amber-800 border border-amber-300',
        'Answered': 'bg-emerald-100 text-emerald-800 border border-emerald-300',
        'Accepted': 'bg-emerald-100 text-emerald-800 border border-emerald-300',
        'Rejected': 'bg-rose-100 text-rose-800 border border-rose-300',
        'Draft': 'bg-purple-100 text-purple-800 border border-purple-300',
        'Sent': 'bg-emerald-100 text-emerald-800 border border-emerald-300',
        'Answer Received': 'bg-amber-100 text-amber-800 border border-amber-300',
        'Not created': 'bg-slate-100 text-slate-700 border border-slate-300',
        'Discontinuated': 'bg-rose-100 text-rose-800 border border-rose-300',
    };
    return STATUS_COLORS[status] || 'bg-slate-100 text-slate-700 border border-slate-300';
}