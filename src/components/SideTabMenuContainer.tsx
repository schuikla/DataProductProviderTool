import { useEffect, useState } from "react";
import type { SideTabType } from "../types/SideTabType";

export function SideTabMenuContainer({ SideTabs }: { SideTabs: SideTabType[]; }) {
    const [activeMainTabId, setActiveMainTabId] = useState(SideTabs[0]?.id);
    const [activeSubTabId, setActiveSubTabId] = useState<string | null>(null);
    
    useEffect(() => {
        if (SideTabs && SideTabs.length > 0) {
            setActiveMainTabId(SideTabs[0].id);
            setActiveSubTabId(null); 
        }
    }, [SideTabs]);

    const activeMainTab = SideTabs.find((t) => t.id === activeMainTabId);
    const activeSubTab = activeMainTab?.subTabs?.find((s) => s.id === activeSubTabId);

    const handleMainTabClick = (tabId: string) => {
        setActiveMainTabId(tabId);
        setActiveSubTabId(null); 
    };

    const handleSubTabClick = (mainTabId: string, subTabId: string) => {
        setActiveMainTabId(mainTabId);
        setActiveSubTabId(subTabId);
    };

    const getButtonClass = (isActive: boolean) =>
        `w-full text-left px-4 py-2 text-sm rounded transition-colors border ${
            isActive
                ? "bg-blue-500 border-blue-500 text-white font-semibold"
                : "bg-transparent border-slate-600 text-slate-400 hover:bg-slate-800 hover:text-slate-200"
        }`;

    return (
        <>
            <div className="w-56 border-r-4 border-blue-500 p-4 flex flex-col gap-2">
                {SideTabs.map((mainTab) => {
                    const isMainActive = activeMainTabId === mainTab.id && activeSubTabId === null;

                    return (
                        <div key={mainTab.id}>
                            <button
                                onClick={() => handleMainTabClick(mainTab.id)}
                                className={getButtonClass(isMainActive)}
                            >
                                {mainTab.label}
                            </button>

                            {mainTab.subTabs && mainTab.subTabs.length > 0 && (
                                <div className="ml-4 mt-2 space-y-2">
                                    {mainTab.subTabs.map((subTab) => {
                                        const isSubActive = activeMainTabId === mainTab.id && activeSubTabId === subTab.id;
                                        
                                        return (
                                            <button
                                                key={subTab.id}
                                                onClick={() => handleSubTabClick(mainTab.id, subTab.id)}
                                                className={getButtonClass(isSubActive)}
                                            >
                                                {subTab.label}
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            <div className="flex-1 p-8">
                <h2 className="text-2xl font-bold text-slate-100 mb-6 border-b border-slate-800 pb-4">
                    {activeSubTab ? `${activeMainTab?.label} -> ${activeSubTab.label}` : activeMainTab?.label}
                </h2>
                
                {activeSubTab?.component
                    ? activeSubTab.component()
                    : activeMainTab?.component && activeMainTab.component()}
            </div>
        </>
    );
}