import type { DeploymentStatus } from "../mocks/implementationMock";
import type { ReceivedRequestStatus, SentRequestStatus, } from "../types/RequestsType";

export function StatusBadge({ status }: { status: ReceivedRequestStatus | SentRequestStatus | DeploymentStatus }) {
    return (
        <span className={`px-2 py-1 rounded text-xs font-medium ${StatusToColor(status)}`}>
            {status}
        </span>
    )
}

function StatusToColor(status: ReceivedRequestStatus | SentRequestStatus | DeploymentStatus) {
    const STATUS_COLORS: Record<ReceivedRequestStatus | SentRequestStatus | DeploymentStatus, string> = {
        'Pending': 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
        'Answered': 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
        'Accepted': 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
        'Rejected': 'bg-rose-500/10 text-rose-500 border border-rose-500/20',
        'Draft': 'bg-blue-500/10 text-blue-500 border border-blue-500/20',
        'Sent': 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
        'Answer Received': 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
        'Not created': 'bg-gray-500/10 text-gray-500 border border-gray-500/20',
        'Denied': 'bg-rose-500/10 text-rose-500 border border-rose-500/20',
        'Approved': 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
    };
    return STATUS_COLORS[status] || 'bg-gray-500/10 text-gray-500 border border-gray-500/20';
}