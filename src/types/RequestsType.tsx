export type DataProductRequest = {
    id: string;
    date: string;
    sender: string;
    message?: string;
    type: RequestType;
    dp: string;
    subject: string;
    status: RequestStatus;
    response?: string;
};

export type RequestStatus = 'Pending' | 'Answered' | 'Accepted' | 'Rejected' | 'Draft';

export type RequestType = 'New DP' | 'General Inquiry' | 'Access Request' | 'Problem Report' | 'Change Request';

export type RequestModalProps = {
    request: DataProductRequest; 
    onClose: () => void;
    onSave: (updatedRequest: DataProductRequest) => void;
}