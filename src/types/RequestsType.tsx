export type DataProductReceivedRequest = {
    id: string;
    date: string;
    sender: string;
    receiver: string;
    message?: string;
    type: RequestType;
    dp: string;
    subject: string;
    status: ReceivedRequestStatus;
    response?: string;
};

export type DataProductSentRequest = {
    id: string;
    date: string;
    type: RequestType;
    sender: string;
    message?: string;
    receiver: string;
    subject: string;
    status: SentRequestStatus;
    response?: string;
    dp: string;
};

export type RequestUnion = DataProductReceivedRequest | DataProductSentRequest;

export type ReceivedRequestStatus = 'Pending' | 'Answered' | 'Accepted' | 'Rejected' | 'Draft';
export type SentRequestStatus = 'Answer Received' | 'Sent' | 'Draft';

export type RequestType = 'New DP' | 'General Inquiry' | 'Access Request' | 'Problem Report' | 'Change Request' | 'Update Approval Request' | 'Publication Approval Request';

export type ReceivedRequestModalProps = {
    request: DataProductReceivedRequest;
    onClose: () => void;
    onSave: (updatedRequest: DataProductReceivedRequest) => void;
}

export type RequestsBaseTableProps = {
    requests: RequestUnion[];
    isSent: boolean;
    onRowClick?: (request: RequestUnion) => void;
}