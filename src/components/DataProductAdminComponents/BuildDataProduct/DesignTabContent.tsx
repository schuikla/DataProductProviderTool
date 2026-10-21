import { Banner } from "../../Banner";

export function DesignTabContent() {
    const aspects = [
        "Identify the consumers' requirements and use cases",
        "Define the output data you want to create",
        "Identify, explore & test data sources you want to use",
        "Define transformations",
        "Define the output ports you want to provide",
        "Derive necessary infrastructure",
        "Define the data model & semantic descriptions for your output data",
        "Define SLAs & data quality that your data product fulfills",
        "Define usage policies & access policies that apply to your data product"
    ];

    return (
        <div className="flex flex-col gap-6 max-w-5xl">
            <Banner>
                This phase is about defining all aspects of your data product in detail. This includes sources you will use, transformations you'll apply to the data, what access modes you'll provide to consumers, and more. This will act as a roadmap for your implementation phase.
            </Banner>

            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                <p className="text-slate-700 text-sm font-medium">
                    A data product canvas can be used as a guideline on what aspects you should consider when designing your data product.
                </p>
                <div className="mt-3 flex items-center gap-2 text-purple-700 text-sm font-bold">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                    <a href="https://www.datamesh-architecture.com/data-product-canvas" className="hover:underline" target="_blank">
                        Example: Data Mesh Architecture: Designing Data Products
                    </a>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-bold text-slate-900 mb-4 mt-2">Aspects you should consider:</h3>
                
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4">
                    {aspects.map((aspect, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <div className="mt-1 flex-shrink-0 bg-purple-50 border border-purple-200 rounded-md p-1">
                                <svg className="w-3.5 h-3.5 text-purple-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="text-sm text-slate-700 leading-relaxed font-medium">{aspect}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200">
                <p className="text-slate-600 text-sm font-medium">
                    Once all these aspects are thought out, you can move to the implementation phase.
                </p>
            </div>
        </div>
    );
}