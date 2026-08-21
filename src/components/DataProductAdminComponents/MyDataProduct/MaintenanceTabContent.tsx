export function MaintenanceTabContent() {
    return (
        <div className="flex flex-col gap-6 max-w-5xl">
            <div className="bg-slate-800/20 border-l-4 border-blue-500 p-5 rounded-r-lg">
                <p className="text-slate-300 leading-relaxed text-sm">
                    To ensure your consumers have the best experience with your data product, you need to maintain it regularly. Unfulfilled SLAs, dropped consumer interest, or requests from other data mesh users might make you consider whether your data product is good in its current form. Depending on the circumstances, you might want to update your data product, create a new version, or create a completely new data product.
                </p>
            </div>

            <div className="mt-4 w-full h-[400px] bg-slate-800/40 border-2 border-dashed border-slate-700 rounded-lg flex flex-col items-center justify-center text-slate-500 group hover:border-slate-500 hover:bg-slate-800/60 transition-colors">
                <svg className="w-12 h-12 mb-3 text-slate-600 group-hover:text-slate-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <img className="w-12 h-12 mb-3 text-slate-600 group-hover:text-slate-400 transition-colors" src="/favicon.svg" alt="Maintenance" />
            </div>
        </div>
    );
}