import { InfoIcon } from "../../InfoIcon";
import type { DataProduct, DataProductVersion } from "../../../types/DataProductType";
import { useEffect, useState } from "react";

const ROLES = ["Developer", "Data Owner", "Data Administrator", "Data Analyst", "Other"];

const FormField = ({ label, value, onChange, info, type = "text", disabled, optional }: { label: string, value: string, onChange: (val: string) => void, info: string, type?: string, disabled?: boolean, optional?: boolean }) => (
    <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                {label}
                {optional && <span className="text-[10px] font-normal lowercase text-slate-400 tracking-normal ml-2">(optional)</span>}</label>
            {disabled && <span className="text-[10px] font-semibold lowercase text-purple-700 tracking-normal ml-2">(auto-generated)</span>}
            <div className="group relative cursor-help text-slate-400 hover:text-purple-700">
                <InfoIcon />
                <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                    {info}
                </div>
            </div>
        </div>
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={disabled}
            className={`border rounded-xl px-3.5 py-2 text-sm focus:outline-none transition-all shadow-sm w-full ${disabled
                    ? "bg-slate-100 border-slate-200 text-slate-400 italic cursor-not-allowed select-none"
                    : "bg-white border-slate-300 text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600"
                }`} />
    </div>
);

export function GlobalMetadataForm({ data, onChange, onSave }: {
    data: Omit<DataProduct, 'versions'>,
    onChange: (d: Omit<DataProduct, 'versions'>) => void,
    onSave: () => void
}) {
    const [ownersList, setOwnersList] = useState<any[]>([]);
    const API_URL = import.meta.env.VITE_API_URL;

    useEffect(() => {
        fetch(`${API_URL}/owners`)
            .then(res => res.json())
            .then(data => setOwnersList(data))
            .catch(err => console.error("Failed to fetch owners:", err));
    }, []);

    const handleChange = (field: keyof typeof data, value: any) => {
        onChange({ ...data, [field]: value });
    };

    const handleOwnerChange = (newOwnerName: string) => {
        const matchedOwner = ownersList.find(o => o.username === newOwnerName);

        onChange({
            ...data,
            owner: newOwnerName,
            domain: matchedOwner ? matchedOwner.domain : ""
        });
    };

    return (
        <div className="flex flex-col gap-8 max-w-5xl">
            <div>
                <h2 className="text-xl font-bold text-slate-900 mb-1">Global Data Product Details</h2>
                <p className="text-sm text-slate-600 mb-6">These settings apply to all versions of this Data Product.</p>

                <div className="flex flex-col gap-2 mb-4">
                    <div className="flex items-center gap-2 relative group w-fit">
                        <h3 className="text-sm font-bold text-purple-700 uppercase tracking-wider border-b border-slate-200 pb-2">
                            General Information
                        </h3>
                        <InfoIcon />
                        <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 pointer-events-none">
                            General information on your data product.
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField label="ID" value={data.id} onChange={(v) => handleChange('id', v)} info="Unique identifier of your data product, generated automatically." disabled />
                    <FormField label="Name" value={data.name} onChange={(v) => handleChange('name', v)} info="Name of your data product. It is used by consumers, so it should be descriptive." />
                    <FormField label="Data Product Owner" value={data.owner} onChange={(v) => handleOwnerChange(v)} info="The person responsible for your data product." />
                    <FormField label="Domain" value={data.domain} onChange={(v) => handleChange('domain', v)} info="Domain your data product belongs to, generated automatically based on the data product's owner domain." disabled />
                </div>

                <div className="mt-6 flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Description</label>
                        <div className="group relative cursor-help text-slate-400 hover:text-purple-700">
                            <InfoIcon />
                            <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                Textual description of your data product explaining details.
                            </div>
                        </div>
                    </div>
                    <textarea
                        value={data.description}
                        onChange={(e) => handleChange('description', e.target.value)}
                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all shadow-sm min-h-[100px] resize-y"
                    />
                </div>
                <div className="mt-6 flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Other People to Contact</label>
                        <div className="group relative cursor-help text-slate-400 hover:text-purple-700">
                            <InfoIcon />
                            <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                Other members of your team.
                            </div>
                        </div>
                    </div>
                    {data.contacts.length > 0 && data.contacts?.map((contact, index) => (
                        <div key={contact.id} className="flex gap-4 items-start relative group">
                            <div className="flex flex-col gap-1 w-1/2">
                                <span className="text-[10px] text-slate-500 uppercase font-bold">Name:</span>
                                <input
                                    value={contact.name}
                                    onChange={(e) => {
                                        const newContacts = [...data.contacts];
                                        newContacts[index].name = e.target.value;
                                        handleChange('contacts', newContacts);
                                    }}
                                    className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                />
                            </div>
                            <div className="flex flex-col gap-1 w-1/2">
                                <span className="text-[10px] text-slate-500 uppercase font-bold">Role:</span>
                                <select
                                    value={contact.role || ""}
                                    onChange={(e) => {
                                        const newContacts = [...data.contacts];
                                        newContacts[index].role = e.target.value;
                                        handleChange('contacts', newContacts);
                                    }}
                                    className="bg-white truncate pr-8 border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                >
                                    <option value="" disabled>Select a role...</option>
                                    {ROLES.map(role => <option key={role} value={role}>{role}</option>)}
                                </select>
                            </div>
                            <button
                                onClick={() => handleChange('contacts', data.contacts.filter(c => c.id !== contact.id))}
                                className="absolute -right-6 top-7 text-slate-400 hover:text-rose-600 transition-colors font-bold"
                            >
                                x
                            </button>
                        </div>
                    ))}
                    <button
                        onClick={() => handleChange('contacts', [...(data.contacts || []), { id: crypto.randomUUID(), name: "", role: "" }])}
                        className="w-full mt-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-sm font-semibold py-2 rounded-xl transition-colors shadow-sm"
                    >
                        + Add Contact
                    </button>
                </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
                <button onClick={onSave} className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 px-8 rounded-lg shadow-sm transition-colors">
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
                <h2 className="text-xl font-bold text-slate-900 mb-1">Version Metadata</h2>
                <p className="text-sm text-slate-600 mb-6">These settings apply ONLY to this specific version.</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <FormField label="Source" value={data.source} onChange={(v) => handleChange('source', v)} info="Data sources used for this data product." />
                    <FormField optional label="Data Model & Semantics" value={data.dataModel} onChange={(v) => handleChange('dataModel', v)} info="Data Model and semantic information of your output data." />
                </div>

                <div className="mt-6 flex flex-col gap-1 mb-8">
                    <div className="flex items-center gap-2">
                        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Version Description</label>
                        <div className="group relative cursor-help text-slate-400 hover:text-purple-700">
                            <InfoIcon />
                            <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                Textual description of specific aspects of this version.
                            </div>
                        </div>
                    </div>
                    <textarea
                        value={data.versionDescription}
                        onChange={(e) => handleChange('versionDescription', e.target.value)}
                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:border-purple-600 focus:ring-1 focus:ring-purple-600 transition-all shadow-sm min-h-[100px] resize-y"
                    />
                </div>

                <div>
                    <div className="flex flex-col gap-2 mb-4">
                        <div className="flex items-center gap-2 relative group w-fit">
                            <h3 className="text-sm font-bold text-purple-700 uppercase tracking-wider border-b border-slate-200 pb-2">
                                Contract Information
                            </h3>
                            <InfoIcon />
                            <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10 pointer-events-none">
                                Information relevant to your data products' data contract.
                            </div>
                        </div>
                    </div>

                    <div className="mb-8 w-1/3">
                        <FormField optional type="date" label="Estimated EOL" value={data.estimatedEOL} onChange={(v) => handleChange('estimatedEOL', v)} info="Estimation of when your data product will be retired." />
                    </div>

                    <div className="flex flex-col gap-2 mb-8">
                        <div className="flex items-center gap-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                                SLAs:
                                <span className="text-[10px] font-normal lowercase text-slate-400 tracking-normal ml-2">(optional)</span>
                            </label>
                            <div className="group relative cursor-help text-slate-400 hover:text-purple-700">
                                <InfoIcon />
                                <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                    Guarantees you can make regarding the service you provide to your consumers.
                                </div>
                            </div>
                        </div>
                        {data.slas?.map((sla, index) => (
                            <div key={sla.id} className="flex gap-4 items-start relative">
                                <div className="flex flex-col gap-1 w-1/3">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Name:</span>
                                    <input
                                        value={sla.name}
                                        onChange={(e) => {
                                            const newSlas = [...data.slas];
                                            newSlas[index].name = e.target.value;
                                            handleChange('slas', newSlas);
                                        }}
                                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 flex-1">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Description:</span>
                                    <input
                                        value={sla.description}
                                        onChange={(e) => {
                                            const newSlas = [...data.slas];
                                            newSlas[index].description = e.target.value;
                                            handleChange('slas', newSlas);
                                        }}
                                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                    />
                                </div>
                                <button onClick={() => handleChange('slas', data.slas.filter(s => s.id !== sla.id))} className="absolute -right-6 top-7 text-slate-400 hover:text-rose-600 transition-colors font-bold">x</button>
                            </div>
                        ))}
                        <button onClick={() => handleChange('slas', [...(data.slas || []), { id: crypto.randomUUID(), name: "", description: "" }])} className="w-full mt-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-sm font-semibold py-2 rounded-xl transition-colors shadow-sm">+</button>
                    </div>

                    <div className="flex flex-col gap-2 mb-8">
                        <div className="flex items-center gap-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Relevant Regulations:</label>
                            <div className="group relative cursor-help text-slate-400 hover:text-purple-700">
                                <InfoIcon />
                                <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                    Regulations that apply to the data product and that have to be adhered to by consumers.
                                </div>
                            </div>
                        </div>
                        {data.regulations?.map((reg, index) => (
                            <div key={reg.id} className="flex gap-4 items-start relative">
                                <div className="flex flex-col gap-1 w-1/3">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Name:</span>
                                    <input
                                        value={reg.name}
                                        onChange={(e) => {
                                            const newRegs = [...data.regulations];
                                            newRegs[index].name = e.target.value;
                                            handleChange('regulations', newRegs);
                                        }}
                                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 flex-1">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Description:</span>
                                    <input
                                        value={reg.description}
                                        onChange={(e) => {
                                            const newRegs = [...data.regulations];
                                            newRegs[index].description = e.target.value;
                                            handleChange('regulations', newRegs);
                                        }}
                                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                    />
                                </div>
                                <button onClick={() => handleChange('regulations', data.regulations.filter(r => r.id !== reg.id))} className="absolute -right-6 top-7 text-slate-400 hover:text-rose-600 transition-colors font-bold">x</button>
                            </div>
                        ))}
                        <button onClick={() => handleChange('regulations', [...(data.regulations || []), { id: crypto.randomUUID(), name: "", description: "" }])} className="w-full mt-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-sm font-semibold py-2 rounded-xl transition-colors shadow-sm">+</button>
                    </div>

                    <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Provided Output Ports:</label>
                            <div className="group relative cursor-help text-slate-400 hover:text-purple-700">
                                <InfoIcon />
                                <div className="absolute bottom-full left-0 mb-2 w-48 p-2.5 bg-white text-slate-700 text-xs rounded-xl shadow-xl border border-slate-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                                    Output ports providing access modes to consumers, including usage instructions.
                                </div>
                            </div>
                        </div>
                        {data.endpoints?.map((ep, index) => (
                            <div key={ep.id} className="flex gap-4 items-start relative">
                                <div className="flex flex-col gap-1 w-1/4">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Name:</span>
                                    <input
                                        value={ep.name}
                                        onChange={(e) => {
                                            const newEps = [...data.endpoints];
                                            newEps[index].name = e.target.value;
                                            handleChange('endpoints', newEps);
                                        }}
                                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 w-1/5">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Delivery Format:</span>
                                    <input
                                        value={ep.deliveryFormat}
                                        onChange={(e) => {
                                            const newEps = [...data.endpoints];
                                            newEps[index].deliveryFormat = e.target.value;
                                            handleChange('endpoints', newEps);
                                        }}
                                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 w-1/5">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Auth Method:</span>
                                    <input
                                        value={ep.authMethod}
                                        onChange={(e) => {
                                            const newEps = [...data.endpoints];
                                            newEps[index].authMethod = e.target.value;
                                            handleChange('endpoints', newEps);
                                        }}
                                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                    />
                                </div>
                                <div className="flex flex-col gap-1 flex-1">
                                    <span className="text-[10px] text-slate-500 uppercase font-bold">Description:</span>
                                    <input
                                        value={ep.description}
                                        onChange={(e) => {
                                            const newEps = [...data.endpoints];
                                            newEps[index].description = e.target.value;
                                            handleChange('endpoints', newEps);
                                        }}
                                        className="bg-white border border-slate-300 rounded-xl px-3.5 py-2 text-sm text-slate-800 focus:border-purple-600 focus:ring-1 focus:ring-purple-600 outline-none shadow-sm"
                                    />
                                </div>
                                <button onClick={() => handleChange('endpoints', data.endpoints.filter(e => e.id !== ep.id))} className="absolute -right-6 top-7 text-slate-400 hover:text-rose-600 transition-colors font-bold">x</button>
                            </div>
                        ))}
                        <button onClick={() => handleChange('endpoints', [...(data.endpoints || []), { id: crypto.randomUUID(), name: "", deliveryFormat: "", authMethod: "", description: "" }])} className="w-full mt-2 border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 text-sm font-semibold py-2 rounded-xl transition-colors shadow-sm">+</button>
                    </div>
                </div>
            </div>

            <div className="pt-4 border-t border-slate-200">
                <button onClick={onSave} className="bg-purple-700 hover:bg-purple-800 text-white font-bold py-2.5 px-8 rounded-lg shadow-sm transition-colors">
                    Save Version Metadata
                </button>
            </div>
        </div>
    );
}