import { Banner } from "../../Banner";

export function OperationTabContent() {
    return (
        <div className="flex flex-col gap-6 max-w-6xl">
            <p className="text-slate-700 leading-relaxed text-lg mb-2 font-normal">
                This tool helps you monitor your data products and manage requests directed at you, maintain and update your data products, and retire them once they are no longer useful.
            </p>

            <Banner>
                Depending on the request and the circumstances, you might want to take further action. This can include referring the person to another existing data product, invoking a change in your data product, or creating a new data product. See the Maintenance section for details.
            </Banner>

            <div className="mt-2">
                <h3 className="text-lg font-bold text-slate-800 mb-4 border-b border-slate-200 pb-2">
                    Types of requests and how to answer them
                </h3>

                <div className="grid md:grid-cols-2 gap-4">
                    {/* Access Requests */}
                    <div className="bg-indigo-50/60 border border-indigo-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-indigo-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-indigo-950 mb-1.5">Access Requests</h4>
                            <p className="text-sm text-indigo-900/80 leading-relaxed">
                                Data mesh users will ask for access to your data product. You need to consider the request, and depending on the person asking and their use case, you accept or reject it. Access requests should be accepted in accordance with regulations and policies. You might have to reject an access request, but you will be able to grant access if you take additional action.
                            </p>
                        </div>
                    </div>

                    {/* Problem Report */}
                    <div className="bg-rose-50/60 border border-rose-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-rose-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-rose-950 mb-1.5">Problem Report</h4>
                            <p className="text-sm text-rose-900/80 leading-relaxed">
                                Data mesh users might report problems they have with your data product. You need to consider and help them if possible, and depending on the problem, deny their request or take additional action.
                            </p>
                        </div>
                    </div>

                    {/* Change Request */}
                    <div className="bg-amber-50/60 border border-amber-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-amber-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-amber-950 mb-1.5">Change Request</h4>
                            <p className="text-sm text-amber-900/80 leading-relaxed">
                                Data mesh users might ask you to change your data product to fit their needs. You need to consider these requests and, depending on the details, deny their request or take additional action.
                            </p>
                        </div>
                    </div>

                    {/* New DP */}
                    <div className="bg-emerald-50/60 border border-emerald-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-emerald-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-emerald-950 mb-1.5">New Data Product</h4>
                            <p className="text-sm text-emerald-900/80 leading-relaxed">
                                Consumers might request that you develop a new data product. You need to consider their request and, depending on the details, deny their request or take additional action.
                            </p>
                        </div>
                    </div>

                    {/* General Inquiry */}
                    <div className="bg-fuchsia-50/60 border border-fuchsia-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-fuchsia-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-fuchsia-950 mb-1.5">General Inquiry</h4>
                            <p className="text-sm text-fuchsia-900/80 leading-relaxed">
                                Data mesh users might have general questions about your data products, documentation, or domain. Use this to provide guidance, share links to resources, or clarify concepts before a formal request is made.
                            </p>
                        </div>
                    </div>

                    {/* Publication Approval Request */}
                    <div className="bg-sky-50/60 border border-sky-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-sky-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-sky-950 mb-1.5">Publication Approval Request</h4>
                            <p className="text-sm text-sky-900/80 leading-relaxed">
                                Submitted when a developer attempts to publish a new data product. As the data product owner, you must review and approve this request to ensure all metadata and compliance requirements are met before it appears in the Data Shop.
                            </p>
                        </div>
                    </div>

                    {/* Update Approval Request */}
                    <div className="bg-orange-50/60 border border-orange-200/80 p-5 rounded-xl flex gap-4 shadow-sm hover:shadow-md transition-all">
                        <div className="mt-1 flex-shrink-0 bg-orange-600 text-white p-2.5 rounded-lg shadow-sm h-fit">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-orange-950 mb-1.5">Update Approval Request</h4>
                            <p className="text-sm text-orange-900/80 leading-relaxed">
                                Submitted when a developer requests to apply modifications to an already published data product. As the owner, you must review and approve these changes before they go live to maintain the integrity of the Data Shop.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
