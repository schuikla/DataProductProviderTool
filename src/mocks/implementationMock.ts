export type Contact = { id: string; name: string; role: string };
export type SLA = { id: string; name: string; description: string };
export type Regulation = { id: string; name: string; description: string };
export type Endpoint = { id: string; name: string; deliveryFormat: string; authMethod: string; description: string };
export type DeploymentStatus = "Not created" | "Draft" | "Pending" | "Approved" | "Denied";

export type DataProductVersion = {
    versionNumber: string;
    metadata: {
        id: string; name: string; domain: string; owner: string;
        source: string; dataModel: string; description: string;
        estimatedEOL: string; slas: SLA[]; regulations: Regulation[]; endpoints: Endpoint[]; contacts: Contact[];
    };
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
    versions: DataProductVersion[];
};

// export const mockDataProducts: DataProduct[] = [
//     {
//         id: "dp-1",
//         name: "Customer Analytics",
//         versions: [
//             {
//                 versionNumber: "1.0",
//                 metadata: {
//                     id: "CUST-001", name: "Customer Analytics Base", domain: "Sales", owner: "Laura Schuiki",
//                     source: "data-team@company.com", dataModel: "Snowflake Relational", description: "Base tables for customer interactions.",
//                     estimatedEOL: "2027-12-31",
//                     slas: [{ id: "1", name: "Uptime", description: "99.9% availability" }],
//                     regulations: [{ id: "1", name: "GDPR", description: "PII data masked" }],
//                     endpoints: [{ id: "1", name: "Prod API", deliveryFormat: "JSON", authMethod: "OAuth2", description: "Main access" }]
//                 },
//                 implementation: { transformationsFile: [], accessModesFile: [], complianceCheckedBy: null }
//             }
//         ]
//     },
//     {
//         id: "dp-2",
//         name: "Fraud Detection",
//         versions: [
//             {
//                 versionNumber: "1.0",
//                 metadata: {
//                     id: "FRAUD-001", name: "Real-time Fraud Engine", domain: "Security", owner: "Guilherme",
//                     source: "sec-ops@company.com", dataModel: "Graph Database", description: "Detects anomalous transaction patterns.",
//                     estimatedEOL: "2028-06-30", slas: [], regulations: [], endpoints: []
//                 },
//                 implementation: { transformationsFile: null, accessModesFile: null, complianceCheckedBy: null }
//             }
//         ]
//     }
// ];

export const generateEmptyDP = (idSuffix: number): DataProduct => ({
    id: `dp-new-${idSuffix}`,
    name: `New Data Product ${idSuffix}`,
    versions: [
        {
            versionNumber: "1.0",
            metadata: {
                id: "", name: "", domain: "", owner: "", source: "", dataModel: "", description: "",
                estimatedEOL: "", slas: [], regulations: [], endpoints: [], contacts: []
            },
            implementation: { transformationsFile: [], accessModesFile: [], complianceCheckedBy: null },
            deployment: {
                requestStatus: "Not created",
                requestMessage: "",
                isPublished: false,
                hasUnpublishedChanges: false
            }
        }
    ]
});