import { Banner } from "../../Banner"

export function MaintenanceTabContent() {
    return (
        <div className="flex flex-col gap-6 max-w-5xl">
            <Banner>
                To ensure your consumers have the best experience with your data product, you need to maintain it regularly. Unfulfilled SLAs, dropped consumer interest, or requests from other data mesh users might make you consider whether your data product is good in its current form. Depending on the circumstances, you might want to update your data product, create a new version, or create a completely new data product.
            </Banner>


            <div className="mt-4 w-full max-w-2xl mx-auto flex items-center justify-center p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
                <img
                    className="w-full h-auto object-contain"
                    src="/Maintenance.png"
                    alt="Maintenance"
                />
            </div>
        </div>
    );
}