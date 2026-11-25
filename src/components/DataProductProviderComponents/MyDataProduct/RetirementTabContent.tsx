import { Banner } from "../../Banner";

export function RetirementTabContent() {
    return (
        <div className="flex flex-col gap-6 max-w-6xl">
            <Banner>
                In this section, you can manage the end-of-life process for your data products. You can choose to retire specific versions or deregister a complete data product from the Data Shop. Once a data product is retired, it will be moved to the Archive, where you can still review its historical metadata and artifacts.
            </Banner>
        </div>
    );
}