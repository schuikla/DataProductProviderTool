export type Contact = { id: string; name: string; role: string };
export type SLA = { id: string; name: string; description: string };
export type Regulation = { id: string; name: string; description: string };
export type Endpoint = { id: string; name: string; deliveryFormat: string; authMethod: string; description: string };
export type DeploymentStatus = "Not created" | "Draft" | "Pending" | "Accepted" | "Rejected" | "Discontinuated";

export type VersionMetadata = {
    versionDescription: string;
    source: string; 
    dataModel: string; 
    estimatedEOL: string; 
    slas: SLA[]; 
    regulations: Regulation[]; 
    endpoints: Endpoint[];
};

export type DataProductVersion = {
    versionNumber: string;
    metadata: VersionMetadata; 
    implementation: {
        transformationsFile: string[]; accessModesFile: string[]; complianceCheckedBy: string | null;
    };
    deployment: {
        requestStatus: DeploymentStatus;
        requestMessage: string;
        isPublished: boolean;
        hasUnpublishedChanges: boolean;
    }
};

export type DataProduct = {
    id: string;          
    name: string;        
    domain: string;      
    owner: string;       
    description: string; 
    contacts: Contact[]; 
    versions: DataProductVersion[];
};

export const generateEmptyDP = (idSuffix: number, currentUsername: string): DataProduct => ({
    id: crypto.randomUUID(),
    name: `New Data Product ${idSuffix}`,
    domain: "",
    owner: "",
    description: "",
    contacts: [
        { id: String(Date.now()), name: currentUsername, role: "Creator" }
    ],
    versions: [
        {
            versionNumber: "1",
            metadata: {
                versionDescription: "",
                source: "", dataModel: "", estimatedEOL: "", slas: [], regulations: [], endpoints: []
            },
            implementation: { transformationsFile: [], accessModesFile: [], complianceCheckedBy: null },
            deployment: {
                requestStatus: "Not created", requestMessage: "", isPublished: false, hasUnpublishedChanges: false
            }
        }
    ]
});