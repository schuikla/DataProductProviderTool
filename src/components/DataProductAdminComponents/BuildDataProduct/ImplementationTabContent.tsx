import { Banner } from "../../Banner";

export function ImplementationTabContent() {
    return (
        <div className="flex flex-col gap-6 max-w-6xl">
            <Banner>
                This phase guides you through the implementation of your data product. It covers the implementation of components, the composition of metadata for the data shop entry, and the preparation of the finished data product for deployment.
            </Banner>
        </div>
    );
}