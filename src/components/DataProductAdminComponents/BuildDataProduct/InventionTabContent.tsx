import { Banner } from "../../Banner";

export function InventionTabContent() {
    return (
        <div className="flex flex-col gap-8 max-w-5xl">
            <p className="text-slate-300 leading-relaxed text-lg">
                Do you have data you would like to share with other people? This tool guides you through creating your very own data product.
            </p>

            <Banner>
                This phase is about verifying that your data product idea is useful to your business. This involves confirming the business benefit and verifying that the idea is compliant with all relevant regulations.
            </Banner>

            <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-lg">
                    <h3 className="text-slate-100 font-semibold mb-4 flex items-center gap-2">
                        <span className="bg-blue-600/20 text-blue-400 p-1.5 rounded-md">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </span>
                        Data Product
                    </h3>
                    <p className="text-sm text-slate-400 mb-4">Make sure you can answer the following questions:</p>
                    <ul className="space-y-3 text-sm text-slate-300">
                        <li className="flex gap-2"><span className="text-blue-500">•</span> What is the output of your data product?</li>
                        <li className="flex gap-2"><span className="text-blue-500">•</span> Does an equivalent data product already exist?</li>
                        <li className="flex gap-2"><span className="text-blue-500">•</span> Can you identify potential consumers of your data product?</li>
                        <li className="flex gap-2"><span className="text-blue-500">•</span> Which regulations apply to the data you want to use as a source? Are you allowed to share the data?</li>
                    </ul>
                </div>

                <div className="bg-slate-800/40 border border-slate-700/50 p-6 rounded-lg">
                    <h3 className="text-slate-100 font-semibold mb-4 flex items-center gap-2">
                        <span className="bg-emerald-600/20 text-emerald-400 p-1.5 rounded-md">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                        </span>
                        Team
                    </h3>
                    <p className="text-sm text-slate-400 mb-4">Additionally, you need to assemble the team that is responsible for creating and maintaining your data product. Make sure you can answer the following questions:</p>
                    <ul className="space-y-3 text-sm text-slate-300">
                        <li className="flex gap-2"><span className="text-emerald-500">•</span> Who will take responsibility as a data product owner?</li>
                        <li className="flex gap-2"><span className="text-emerald-500">•</span> Who else will be part of the team? What will be their roles?</li>
                    </ul>
                </div>
            </div>

            <div className="py-4">
                <p className="text-slate-300 leading-relaxed mb-6">
                    Afterwards, you can decide on the creation of the data product with all stakeholders. If creation is approved, move on to the design phase.
                </p>

                <h3 className="text-lg font-semibold text-slate-100 mb-4 border-b border-slate-800 pb-2">Roles Overview</h3>
                <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start">
                        <div className="min-w-[220px] flex items-center gap-2">
                            <span className="font-medium text-slate-200">Data Product Owner</span>
                            <span className="text-[10px] uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20 px-1.5 py-0.5 rounded">Required</span>
                        </div>
                        <p className="text-sm text-slate-400">Is ultimately responsible for the data product and decides when it is ready to be published. They can delegate tasks to the other roles.</p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start">
                        <div className="min-w-[220px] flex items-center gap-2">
                            <span className="font-medium text-slate-200">Data Product Manager</span>
                            <span className="text-[10px] uppercase tracking-wider bg-slate-700/50 text-slate-400 border border-slate-600 px-1.5 py-0.5 rounded">Optional</span>
                        </div>
                        <p className="text-sm text-slate-400">Oversees data product creation and maintenance. They can delegate tasks to developers.</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-start">
                        <div className="min-w-[220px] flex items-center gap-2">
                            <span className="font-medium text-slate-200">Data Product Developer</span>
                            <span className="text-[10px] uppercase tracking-wider bg-slate-700/50 text-slate-400 border border-slate-600 px-1.5 py-0.5 rounded">Optional</span>
                        </div>
                        <p className="text-sm text-slate-400">Is responsible for designing, implementing, and updating the components comprising the data product.</p>
                    </div>
                </div>
                
                <p className="text-xs text-slate-500 mt-4 italic">
                    * Not all roles are required. If an optional role is not utilized, its responsibilities are taken up by another role.
                </p>
            </div>
        </div>
    );
}