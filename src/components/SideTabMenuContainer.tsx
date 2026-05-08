import { useEffect, useState, type JSX } from "react";
import type { SideTabType } from "../types/SideTabType";

export function SideTabMenuContainer({ SideTabs }: { SideTabs: SideTabType[]; }) {
    const [activeSideTab, setActiveSideTab] = useState(SideTabs[0].id);

    useEffect(() => {
        setActiveSideTab(SideTabs[0].id);
    }, [SideTabs]);
    const activeTab = SideTabs.find((t) => t.id === activeSideTab);

    return (
        <>
            <div className="w-56 border-r-4 border-blue-500 p-4 flex flex-col gap-2">
                {SideTabs.map((sideTab) => {
                    const isActive = activeSideTab === sideTab.id;
                    return (
                        <button
                            key={sideTab.id}
                            onClick={() => setActiveSideTab(sideTab.id)}
                            className={`w-full text-left px-4 py-2 text-sm rounded transition-colors border ${isActive
                                ? 'bg-blue-500 border-blue-500 text-white font-semibold'
                                : 'bg-transparent border-slate-600 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                                }`}
                        >
                            {sideTab.label}
                        </button>
                    );
                })}
            </div>

            <div className="flex-1 p-8">
                <h2 className="text-2xl font-bold text-slate-100 mb-6 border-b border-slate-800 pb-4">
                    {activeTab?.label}
                </h2>
                {activeTab?.component()}
            </div>
        </>
    );
}