import { useState } from "react";
import { RequestsTable } from "./RequestsTable";


export function OperationTabContent() {
    const [filter, setFilter] = useState("All");

    return (
        <div className="flex flex-col xl:flex-row gap-8 w-full h-full">
            <RequestsTable filter={filter} setFilter={setFilter} />

            {/* TODO: Monitoring Container */}
            <div className="w-full xl:w-[400px] 2xl:w-[550px] border-slate-700 rounded-lg p-6 flex items-center justify-center text-slate-500">
                <p>Monitoring</p>
            </div>
        </div>
    );
}
