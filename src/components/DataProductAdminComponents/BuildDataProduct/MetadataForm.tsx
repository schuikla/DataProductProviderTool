import { InfoIcon } from "../../InfoIcon";
import type { DataProduct, DataProductVersion } from "../../../types/DataProductType";

const ROLES = ["Developer", "Data Owner", "Data Administrator", "Data Analyst", "Other"];

const FormField = ({ label, value, onChange, info, type = "text" }: { label: string, value: string, onChange: (val: string) => void, info: string, type?: string }) => (
    <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{label}</label>
            <div className="group relative cursor-help text-slate-500 hover:text-blue-400">
                <InfoIcon />
                <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                    {info}
                </div>
            </div>
        </div>
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors"
        />
    </div>
);

export function GlobalMetadataForm({ data, onChange, onSave }: {
    data: Omit<DataProduct, 'versions'>,
    onChange: (d: Omit<DataProduct, 'versions'>) => void,
    onSave: () => void
}) {
    const handleChange = (field: keyof typeof data, value: any) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className="flex flex-col gap-8 max-w-5xl">
            <div>
                <h2 className="text-xl font-bold text-slate-100 mb-1">Global Data Product Details</h2>
                <p className="text-sm text-slate-400 mb-6">These settings apply to all versions of this Data Product.</p>

                <h3 className="text-sm font-bold text-blue-500 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">General Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField label="ID" value={data.id} onChange={(v) => handleChange('id', v)} info="Unique identifier for this DP" />
                    <FormField label="Name" value={data.name} onChange={(v) => handleChange('name', v)} info="Display name in the Data Shop" />
                    <FormField label="Domain" value={data.domain} onChange={(v) => handleChange('domain', v)} info="Business domain (e.g., Sales, HR)" />
                    <FormField label="DP Owner" value={data.owner} onChange={(v) => handleChange('owner', v)} info="Person responsible for this DP" />
                </div>

                <div className="mt-6 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Description</label>
                        <div className="group relative cursor-help text-slate-500 hover:text-blue-400">
                            <InfoIcon />
                            <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                A brief summary of what this Data Product does and its main use cases.
                            </div>
                        </div>
                    </div>
                    <textarea
                        value={data.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors min-h-[100px] resize-y"
                    />
                </div>
                <div className="mt-6 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Other People to Contact</label>
                        <div className="group relative cursor-help text-slate-500 hover:text-blue-400">
                            <InfoIcon />
                            <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                Add other people who can be contacted regarding this Data Product.
                            </div>
                        </div>
                    </div>
                    {data.contacts.length > 0 && data.contacts?.map((contact, index) => (
                        <div key={contact.id} className="flex gap-4 items-start relative group">
                            <div className="flex flex-col gap-1 w-1/2">
                                <span className="text-[10px] text-slate-500 uppercase">Name:</span>
                                <input
                                    value={contact.name}
                                    onChange={(e) => {
                                        const newContacts = [...data.contacts];
                                        newContacts[index].name = e.target.value;
                                        handleChange('contacts', newContacts);
                                    }}
                                    className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                />
                            </div>
                            <div className="flex flex-col gap-1 w-1/2">
                                <span className="text-[10px] text-slate-500 uppercase">Role:</span>
                                <select
                                    value={contact.role}
                                    onChange={(e) => {
                                        const newContacts = [...data.contacts];
                                        newContacts[index].role = e.target.value;
                                        handleChange('contacts', newContacts);
                                    }}
                                    className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                >
                                    <option value="" disabled>Select a role...</option>
                                    {ROLES.map(role => <option key={role} value={role}>{role}</option>)}
                                </select>
                            </div>
                            <button
                                onClick={() => handleChange('contacts', data.contacts.filter(c => c.id !== contact.id))}
                                className="absolute -right-6 top-5 text-slate-400 hover:text-rose-500 transition-colors"
                            >
                                x
                            </button>
                        </div>
                    ))}
                    <button
                        onClick={() => handleChange('contacts', [...(data.contacts || []), { id: crypto.randomUUID(), name: "", role: "" }])}
                        className="w-full mt-2 border border-slate-700 bg-slate-900/30 hover:bg-slate-800 text-slate-400 text-sm py-1 rounded transition-colors"
                    >
                        +
                    </button>
                </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
                <button onClick={onSave} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-8 rounded">
                    Save Global Metadata
                </button>
            </div>
        </div>
    );
}

export function VersionMetadataForm({ data, onChange, onSave }: {
    data: DataProductVersion['metadata'],
    onChange: (d: DataProductVersion['metadata']) => void,
    onSave: () => void
}) {
    const handleChange = (field: keyof typeof data, value: any) => {
        onChange({ ...data, [field]: value });
    };

    return (
        <div className="flex flex-col gap-8 max-w-5xl">
            <div>
                <h2 className="text-xl font-bold text-slate-100 mb-1">Version Metadata</h2>
                <p className="text-sm text-slate-400 mb-6">These settings apply ONLY to this specific version.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <FormField label="Source" value={data.source} onChange={(v) => handleChange('source', v)} info="Source of the data" />
                    <FormField label="Data Model & Semantics" value={data.dataModel} onChange={(v) => handleChange('dataModel', v)} info="Link or description of the schema" />
                    <FormField type="date" label="Estimated EOL" value={data.estimatedEOL} onChange={(v) => handleChange('estimatedEOL', v)} info="When this version will be deprecated" />
                </div>

                <div className="mt-6 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Description</label>
                        <div className="group relative cursor-help text-slate-500 hover:text-blue-400">
                            <InfoIcon />
                            <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                A brief summary of what this Data Product does and its main use cases.
                            </div>
                        </div>
                    </div>
                    <textarea
                        value={data.versionDescription}
                        onChange={(e) => handleChange('versionDescription', e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded-md px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-colors min-h-[100px] resize-y"
                    />
                </div>

                <div>
                    <h3 className="text-sm font-bold text-blue-500 uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Contract Information</h3>

                    <div className="mb-8 w-1/3">
                        <FormField type="date" label="Estimated EOL" value={data.estimatedEOL} onChange={(v) => handleChange('estimatedEOL', v)} info="When this DP will be deprecated" />
                    </div>

                    <div className="flex flex-col gap-2 mb-8">
                        <div className="flex items-center gap-2">
                            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">SLAs:</label>
                            <div className="group relative cursor-help text-slate-500 hover:text-blue-400">
                                <InfoIcon />
                                <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                    Add the SLAs that apply to this Data Product.
                                </div>
                            </div>
                        </div>
                        {data.slas?.map((sla, index) => (
                            <div key={sla.id} className="flex gap-4 items-start relative">
                                <div className="flex flex-col gap-1 w-1/3">
                                    <span className="text-[10px] text-slate-500 uppercase">Name:</span>
                                    <input
                                        value={sla.name}
                                        onChange={(e) => {
                                            const newSlas = [...data.slas];
                                            newSlas[index].name = e.target.value;
                                            handleChange('slas', newSlas);
                                        }}
                                        className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 flex-1">
                                    <span className="text-[10px] text-slate-500 uppercase">Description:</span>
                                    <input
                                        value={sla.description}
                                        onChange={(e) => {
                                            const newSlas = [...data.slas];
                                            newSlas[index].description = e.target.value;
                                            handleChange('slas', newSlas);
                                        }}
                                        className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <button onClick={() => handleChange('slas', data.slas.filter(s => s.id !== sla.id))} className="absolute -right-6 top-5 text-slate-400 hover:text-rose-500 transition-colors">x</button>
                            </div>
                        ))}
                        <button onClick={() => handleChange('slas', [...(data.slas || []), { id: crypto.randomUUID(), name: "", description: "" }])} className="w-full mt-2 border border-slate-700 bg-slate-900/30 hover:bg-slate-800 text-slate-400 text-sm py-1 rounded transition-colors">+</button>
                    </div>

                    <div className="flex flex-col gap-2 mb-8">
                        <div className="flex items-center gap-2">
                            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Relevant Regulations:</label>
                            <div className="group relative cursor-help text-slate-500 hover:text-blue-400">
                                <InfoIcon />
                                <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                    Add the regulations that apply to this Data Product.
                                </div>
                            </div>
                        </div>
                        {data.regulations?.map((reg, index) => (
                            <div key={reg.id} className="flex gap-4 items-start relative">
                                <div className="flex flex-col gap-1 w-1/3">
                                    <span className="text-[10px] text-slate-500 uppercase">Name:</span>
                                    <input
                                        value={reg.name}
                                        onChange={(e) => {
                                            const newRegs = [...data.regulations];
                                            newRegs[index].name = e.target.value;
                                            handleChange('regulations', newRegs);
                                        }}
                                        className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 flex-1">
                                    <span className="text-[10px] text-slate-500 uppercase">Description:</span>
                                    <input
                                        value={reg.description}
                                        onChange={(e) => {
                                            const newRegs = [...data.regulations];
                                            newRegs[index].description = e.target.value;
                                            handleChange('regulations', newRegs);
                                        }}
                                        className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <button onClick={() => handleChange('regulations', data.regulations.filter(r => r.id !== reg.id))} className="absolute -right-6 top-5 text-slate-400 hover:text-rose-500 transition-colors">x</button>
                            </div>
                        ))}
                        <button onClick={() => handleChange('regulations', [...(data.regulations || []), { id: crypto.randomUUID(), name: "", description: "" }])} className="w-full mt-2 border border-slate-700 bg-slate-900/30 hover:bg-slate-800 text-slate-400 text-sm py-1 rounded transition-colors">+</button>
                    </div>

                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Provided Endpoints:</label>
                            <div className="group relative cursor-help text-slate-500 hover:text-blue-400">
                                <InfoIcon />
                                <div className="absolute bottom-full left-0 mb-2 w-48 p-2 bg-slate-800 text-slate-200 text-xs rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                    Add the endpoints that this Data Product provides, along with their delivery format and authentication method.
                                </div>
                            </div>
                        </div>
                        {data.endpoints?.map((ep, index) => (
                            <div key={ep.id} className="flex gap-4 items-start relative">
                                <div className="flex flex-col gap-1 w-1/4">
                                    <span className="text-[10px] text-slate-500 uppercase">Name:</span>
                                    <input
                                        value={ep.name}
                                        onChange={(e) => {
                                            const newEps = [...data.endpoints];
                                            newEps[index].name = e.target.value;
                                            handleChange('endpoints', newEps);
                                        }}
                                        className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 w-1/5">
                                    <span className="text-[10px] text-slate-500 uppercase">Delivery Format:</span>
                                    <input
                                        value={ep.deliveryFormat}
                                        onChange={(e) => {
                                            const newEps = [...data.endpoints];
                                            newEps[index].deliveryFormat = e.target.value;
                                            handleChange('endpoints', newEps);
                                        }}
                                        className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 w-1/5">
                                    <span className="text-[10px] text-slate-500 uppercase">Auth Method:</span>
                                    <input
                                        value={ep.authMethod}
                                        onChange={(e) => {
                                            const newEps = [...data.endpoints];
                                            newEps[index].authMethod = e.target.value;
                                            handleChange('endpoints', newEps);
                                        }}
                                        className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 flex-1">
                                    <span className="text-[10px] text-slate-500 uppercase">Description:</span>
                                    <input
                                        value={ep.description}
                                        onChange={(e) => {
                                            const newEps = [...data.endpoints];
                                            newEps[index].description = e.target.value;
                                            handleChange('endpoints', newEps);
                                        }}
                                        className="bg-slate-950 border border-slate-700 rounded px-3 py-1.5 text-sm text-slate-200 focus:border-blue-500 outline-none"
                                    />
                                </div>
                                <button onClick={() => handleChange('endpoints', data.endpoints.filter(e => e.id !== ep.id))} className="absolute -right-6 top-5 text-slate-400 hover:text-rose-500 transition-colors">x</button>
                            </div>
                        ))}
                        <button onClick={() => handleChange('endpoints', [...(data.endpoints || []), { id: crypto.randomUUID(), name: "", deliveryFormat: "", authMethod: "", description: "" }])} className="w-full mt-2 border border-slate-700 bg-slate-900/30 hover:bg-slate-800 text-slate-400 text-sm py-1 rounded transition-colors">+</button>
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
                <button onClick={onSave} className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-8 rounded">
                    Save Version Metadata
                </button>
            </div>
        </div>
    );
}