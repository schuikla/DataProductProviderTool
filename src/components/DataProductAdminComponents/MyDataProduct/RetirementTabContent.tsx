import { Banner } from "../../Banner";

export function RetirementTabContent() {
    return (
        <div className="flex flex-col gap-6 max-w-5xl">
            <Banner type="warning">
                In this section, you can retire your data products or specific versions of them. Start by selecting the data product and version you want to retire. If you want to retire the complete data product select <strong>“all versions”</strong>. Before you can retire your data product you need to notify consumers and upstream providers.
            </Banner>
        </div>
    );
}