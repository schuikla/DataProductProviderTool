import type { SideTabType } from "../types/SideTabType";

interface SideTabMenuContainerProps {
    SideTabs: SideTabType[];
    activeMainTabId: string;
    setActiveMainTabId: (id: string) => void;
    activeSubTabId: string | null;
    setActiveSubTabId: (id: string | null) => void;
}

export function SideTabMenuContainer({ 
    SideTabs, 
    activeMainTabId, 
    setActiveMainTabId, 
    activeSubTabId, 
    setActiveSubTabId 
}: SideTabMenuContainerProps) {

    const activeMainTab = SideTabs.find((t) => t.id === activeMainTabId) || SideTabs[0];
    
    const activeSubTab = activeMainTab?.subTabs?.find((s) => s.id === activeSubTabId);

    const handleMainTabClick = (mainTab: SideTabType) => {
        setActiveMainTabId(mainTab.id);
        setActiveSubTabId(null);
    };

    const handleSubTabClick = (mainTabId: string, subTabId: string) => {
        setActiveMainTabId(mainTabId);
        setActiveSubTabId(subTabId);
    };

    const getButtonClass = (isActive: boolean) =>
        `w-full text-left px-4 py-2 text-sm rounded transition-colors border ${
            isActive
                ? "bg-purple-600 border-purple-600 text-white font-semibold"
                : "bg-white border-slate-200 text-slate-600 hover:bg-purple-50 hover:text-purple-700"
        }`;

    return (
        <>
            <div className="w-56 border-r border-slate-200 p-4 flex flex-col gap-2">
                {SideTabs.map((mainTab) => {
                    const isMainCurrentTab = activeMainTabId === mainTab.id;
                    const hasSubTabs = mainTab.subTabs && mainTab.subTabs.length > 0;
                    
                    const isMainActive = isMainCurrentTab && (activeSubTabId === null || !hasSubTabs);

                    return (
                        <div key={mainTab.id} className="flex flex-col gap-2">
                            <button
                                onClick={() => handleMainTabClick(mainTab)}
                                className={`${getButtonClass(isMainActive)} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2`}
                            >
                                {mainTab.label}
                            </button>

                            {hasSubTabs && (
                                <div className="ml-4 space-y-2 mb-1">
                                    {mainTab.subTabs!.map((subTab) => {
                                        const isSubActive = isMainCurrentTab && activeSubTabId === subTab.id;
                                        
                                        return (
                                            <button
                                                key={subTab.id}
                                                onClick={() => handleSubTabClick(mainTab.id, subTab.id)}
                                                className={`${getButtonClass(isSubActive)} focus-size text-xs py-1.5`}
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

            <div className="flex-1 p-8 overflow-y-auto">
                <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-4">
                    {activeSubTab ? `${activeSubTab.label}` : activeMainTab?.label}
                </h2>
                
                {activeSubTab?.component
                    ? activeSubTab.component()
                    : activeMainTab?.component && activeMainTab.component()}
            </div>
        </>
    );
}