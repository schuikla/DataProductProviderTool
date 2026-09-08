import { useState } from "react";
import type { DataProduct } from "../../../types/DataProductType";

interface DetailsModalProps {
    dp: DataProduct;
    onClose: () => void;
    isArchived: boolean;
    onUnretire?: (dpId: string, versionNumber: string) => void;
}

export function DetailsModal({ dp, onClose, isArchived, onUnretire }: DetailsModalProps) {
    const shownedVersions = isArchived ? dp.versions.filter(v => v.deployment.requestStatus === "Discontinuated") : dp.versions.filter(v => v.deployment.isPublished);
    const [activeTab, setActiveTab] = useState(shownedVersions[0]?.versionNumber);

    const handleModalClick = (e: React.MouseEvent) => e.stopPropagation();

    const activeVersionData = shownedVersions.find(v => v.versionNumber === activeTab);

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-slate-900 border border-slate-700 w-full max-w-4xl max-h-[90vh] rounded-lg shadow-2xl flex flex-col overflow-hidden" onClick={handleModalClick}>
                
                <div className="p-6 border-b border-slate-800 bg-slate-950/50 flex flex-col gap-4 shrink-0">
                    <div className="flex justify-between items-start">
                        <h2 className="text-2xl font-bold text-slate-100">{dp.name} <span className="text-sm font-normal text-slate-500 ml-2">({dp.id})</span></h2>
                        <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors p-1">✕</button>
                    </div>

                    <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                            <span className="block text-[10px] uppercase font-semibold text-slate-500 mb-1">Domain</span>
                            <span className="text-slate-300">{dp.domain || "N/A"}</span>
                        </div>
                        <div>
                            <span className="block text-[10px] uppercase font-semibold text-slate-500 mb-1">Owner</span>
                            <span className="text-slate-300">{dp.owner || "N/A"}</span>
                        </div>
                        <div className="col-span-3">
                            <span className="block text-[10px] uppercase font-semibold text-slate-500 mb-1">Description</span>
                            <span className="text-slate-300">{dp.description || "No description provided."}</span>
                        </div>
                        
                        <div className="col-span-3 pt-2 border-t border-slate-800">
                            <span className="block text-[10px] uppercase font-semibold text-slate-500 mb-2">Contacts</span>
                            {dp.contacts && dp.contacts.length > 0 ? (
                                <div className="flex flex-wrap gap-2">
                                    {dp.contacts.map(contact => (
                                        <span key={contact.id} className="bg-slate-800 text-slate-300 px-3 py-1 text-xs rounded border border-slate-700">
                                            <strong className="text-slate-200">{contact.name}</strong> • {contact.role}
                                        </span>
                                    ))}
                                </div>
                            ) : <span className="text-slate-500 italic text-xs">No contacts listed.</span>}
                        </div>
                    </div>
                </div>

                <div className="flex flex-col flex-1 overflow-hidden">
                    <div className="flex bg-slate-900 border-b border-slate-800 px-6 pt-4 gap-2 shrink-0 overflow-x-auto">
                        {shownedVersions.map(v => (
                            <button
                                key={v.versionNumber}
                                onClick={() => setActiveTab(v.versionNumber)}
                                className={`px-6 py-2 text-sm font-semibold rounded-t-lg transition-colors border border-b-0 ${
                                    activeTab === v.versionNumber 
                                    ? "bg-slate-800 border-slate-700 text-blue-400" 
                                    : "bg-transparent border-transparent text-slate-500 hover:text-slate-300 hover:bg-slate-800/50"
                                }`}
                            >
                                Version {v.versionNumber}
                            </button>
                        ))}
                    </div>

                    <div className="p-6 overflow-y-auto flex-1 bg-slate-800/20">
                        {activeVersionData && (
                            <div className="flex flex-col gap-10">
                                
                                <div>
                                    <h3 className="text-sm font-bold text-slate-100 border-b border-slate-700 pb-2 mb-4 uppercase tracking-wider">Metadata</h3>
                                    <div className="grid grid-cols-2 gap-y-6 gap-x-8 text-sm">
                                        <div>
                                            <span className="block text-[10px] uppercase text-slate-500">Source</span>
                                            <span className="text-slate-300">{activeVersionData.metadata.source || "-"}</span>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] uppercase text-slate-500">Data Model</span>
                                            <span className="text-slate-300">{activeVersionData.metadata.dataModel || "-"}</span>
                                        </div>
                                        <div>
                                            <span className="block text-[10px] uppercase text-slate-500">Estimated EOL</span>
                                            <span className="text-slate-300">{activeVersionData.metadata.estimatedEOL || "-"}</span>
                                        </div>
                                        <div className="col-span-2">
                                            <span className="block text-[10px] uppercase text-slate-500">Version Description</span>
                                            <span className="text-slate-300">{activeVersionData.metadata.versionDescription || "-"}</span>
                                        </div>

                                        <div className="col-span-2">
                                            <span className="block text-[10px] uppercase text-slate-500 mb-2">Service Level Agreements (SLAs)</span>
                                            {activeVersionData.metadata.slas?.length > 0 ? (
                                                <div className="flex flex-col gap-2">
                                                    {activeVersionData.metadata.slas.map(sla => (
                                                        <div key={sla.id} className="bg-slate-900/50 p-3 rounded border border-slate-700 text-slate-300 text-xs">
                                                            <strong className="text-slate-200 block mb-1">{sla.name}</strong>
                                                            {sla.description}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : <span className="text-slate-500 italic text-xs">None</span>}
                                        </div>

                                        <div className="col-span-2">
                                            <span className="block text-[10px] uppercase text-slate-500 mb-2">Relevant Regulations</span>
                                            {activeVersionData.metadata.regulations?.length > 0 ? (
                                                <div className="flex flex-col gap-2">
                                                    {activeVersionData.metadata.regulations.map(reg => (
                                                        <div key={reg.id} className="bg-slate-900/50 p-3 rounded border border-slate-700 text-slate-300 text-xs">
                                                            <strong className="text-slate-200 block mb-1">{reg.name}</strong>
                                                            {reg.description}
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : <span className="text-slate-500 italic text-xs">None</span>}
                                        </div>

                                        <div className="col-span-2">
                                            <span className="block text-[10px] uppercase text-slate-500 mb-2">Provided Endpoints</span>
                                            {activeVersionData.metadata.endpoints?.length > 0 ? (
                                                <div className="flex flex-col gap-2">
                                                    {activeVersionData.metadata.endpoints.map(ep => (
                                                        <div key={ep.id} className="bg-slate-900/50 p-3 rounded border border-slate-700 text-slate-300 text-xs flex flex-col gap-1">
                                                            <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-1">
                                                                <strong className="text-blue-400 font-medium text-sm">{ep.name}</strong>
                                                                <div className="flex gap-2">
                                                                    <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Format: {ep.deliveryFormat}</span>
                                                                    <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800">Auth: {ep.authMethod}</span>
                                                                </div>
                                                            </div>
                                                            <p className="text-slate-400">{ep.description}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                            ) : <span className="text-slate-500 italic text-xs">None</span>}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 className="text-sm font-bold text-slate-100 border-b border-slate-700 pb-2 mb-4 uppercase tracking-wider">Implementation Components</h3>
                                    <div className="flex flex-col gap-6 text-sm">
                                        <div>
                                            <span className="block text-[10px] uppercase text-slate-500 mb-2">Transformations Files</span>
                                            {activeVersionData.implementation.transformationsFile?.length > 0 ? (
                                                <ul className="flex flex-wrap gap-2 text-slate-300">
                                                    {activeVersionData.implementation.transformationsFile.map(f => (
                                                        <li key={f} className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded text-xs flex items-center gap-2">
                                                            <span className="text-blue-400">📄</span> {f}
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : <span className="text-slate-500 italic text-xs">None</span>}
                                        </div>
                                        
                                        <div>
                                            <span className="block text-[10px] uppercase text-slate-500 mb-2">Access Modes Files</span>
                                            {activeVersionData.implementation.accessModesFile?.length > 0 ? (
                                                <ul className="flex flex-wrap gap-2 text-slate-300">
                                                    {activeVersionData.implementation.accessModesFile.map(f => (
                                                        <li key={f} className="bg-slate-900 border border-slate-700 px-3 py-1.5 rounded text-xs flex items-center gap-2">
                                                            <span className="text-blue-400">📄</span> {f}
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : <span className="text-slate-500 italic text-xs">None</span>}
                                        </div>
                                        
                                        <div>
                                            <span className="block text-[10px] uppercase text-slate-500">Compliance Checked By</span>
                                            <span className="text-slate-300 block mt-1 bg-slate-900/50 w-fit px-3 py-1 rounded border border-slate-800 text-xs">
                                                {activeVersionData.implementation.complianceCheckedBy || "Pending"}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        )}
                    </div>
                </div>

                <div className="gap-3 p-4 border-t border-slate-800 bg-slate-900 shrink-0 flex justify-end">
                    {isArchived && onUnretire && activeTab ? (
                        <button 
                            onClick={() => onUnretire(dp.id, activeTab)}
                            className="bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white border border-emerald-700/50 hover:border-emerald-500 px-4 py-2 rounded text-sm font-semibold transition-colors"
                        >
                            Restore Version {activeTab}
                        </button>
                    ) : <div />}
                    <button onClick={onClose} className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-2 rounded text-sm font-semibold transition-colors">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}