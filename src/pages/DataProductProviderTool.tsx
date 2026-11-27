import { useState } from 'react';
import { SideTabMenuContainer } from '../components/SideTabMenuContainer';
import { OperationTabContent } from '../components/DataProductProviderComponents/MyDataProduct/OperationTabContent';
import type { SideTabType } from '../types/SideTabType';
import { ReceivedRequests } from '../components/DataProductProviderComponents/MyDataProduct/ReceivedRequests';
import { SentRequests } from '../components/DataProductProviderComponents/MyDataProduct/SentRequests';
import { MetadataManager } from '../components/DataProductProviderComponents/BuildDataProduct/MetadataManager';
import { ComponentsManager } from '../components/DataProductProviderComponents/BuildDataProduct/ComponentsManager';
import { DeploymentManager } from '../components/DataProductProviderComponents/BuildDataProduct/DeploymentManager';
import { RetirementManager } from '../components/DataProductProviderComponents/MyDataProduct/RetirementManager';
import { ArchiveManager } from '../components/DataProductProviderComponents/MyDataProduct/ArchiveManager';
import { InventionTabContent } from '../components/DataProductProviderComponents/BuildDataProduct/InventionTabContent';
import { DesignTabContent } from '../components/DataProductProviderComponents/BuildDataProduct/DesignTabContent';
import { ImplementationTabContent } from '../components/DataProductProviderComponents/BuildDataProduct/ImplementationTabContent';
import { MaintenanceTabContent } from '../components/DataProductProviderComponents/MyDataProduct/MaintenanceTabContent';
import { RetirementTabContent } from '../components/DataProductProviderComponents/MyDataProduct/RetirementTabContent';
import { MyDataProducts } from '../components/DataProductProviderComponents/MyDataProduct/MyDataProducts';
import { MonitoringContent } from '../components/DataProductProviderComponents/MyDataProduct/MonitoringContent';

const MAIN_TABS = [
    { id: 'manage-my-data-products', label: 'Manage My Data Products' },
    { id: 'build-your-data-product', label: 'Build Your Own Data Product' },
];

export function DataProductProviderTool() {
    const [activeMainTab, setActiveMainTab] = useState(MAIN_TABS[0].id);

    const [activeMainTabId, setActiveMainTabId] = useState('operation');
    const [activeSubTabId, setActiveSubTabId] = useState<string | null>('my-data-products');
    const [selectedDpFilter, setSelectedDpFilter] = useState<string | undefined>(undefined);

    const handleOperationNavigateTab = (tabName: string, selectedDpName?: string) => {
        setActiveMainTabId('operation');
        setActiveSubTabId(tabName);
        setSelectedDpFilter(selectedDpName);
    };

    const handleImplementationNavigateTab = (tabName: string, selectedDpName?: string) => {
        setActiveMainTab('build-your-data-product');   
        setActiveMainTabId('implementation');
        setActiveSubTabId(tabName);
        setSelectedDpFilter(selectedDpName);
    };

    const handleSubTabChange = (subTabId: string | null) => {
        setActiveSubTabId(subTabId);
        setSelectedDpFilter(undefined);
    };

    const SIDE_TABS_MY_DP: SideTabType[] = [
        {
            id: 'operation', label: 'Operation', component: () => <OperationTabContent />, subTabs: [
                { id: 'my-data-products', label: 'My Data Products', component: () => <MyDataProducts onNavigateTab={handleOperationNavigateTab} onNavigateImplementationTab={handleImplementationNavigateTab} /> },
                { id: 'received-requests', label: 'Received Requests', component: () => <ReceivedRequests initialDpFilter={selectedDpFilter} /> },
                { id: 'sent-requests', label: 'Sent Requests', component: () => <SentRequests /> },
                { id: 'monitoring', label: 'Monitoring', component: () => <MonitoringContent initialDpFilter={selectedDpFilter} onNavigateImplementationTab={handleImplementationNavigateTab} /> },
            ],
        },
        {
            id: 'maintenance', label: 'Maintenance', component: () => <MaintenanceTabContent />
        },
        {
            id: 'retirement', label: 'Retirement', component: () => <RetirementTabContent />, subTabs: [
                { id: 'retire data product', label: 'Retire Data Product', component: () => <RetirementManager /> },
                { id: 'archive', label: 'Archive', component: () => <ArchiveManager /> },
            ]
        },
    ];

    const SIDE_TABS_BUILD_DP: SideTabType[] = [
        {
            id: 'invention', label: 'Invention', component: () => <InventionTabContent />
        },
        { id: 'design', label: 'Design', component: () => <DesignTabContent /> },
        {
            id: 'implementation', label: 'Implementation', component: () => <ImplementationTabContent />, subTabs: [
                { id: 'components', label: 'Components', component: () => <ComponentsManager /> },
                { id: 'metadata', label: 'Metadata', component: () => <MetadataManager initialDpFilter={selectedDpFilter} /> },
                { id: 'deployment', label: 'Deployment', component: () => <DeploymentManager /> },
            ]
        },
    ];

    const activeSubTabs = activeMainTab === 'manage-my-data-products' ? SIDE_TABS_MY_DP : SIDE_TABS_BUILD_DP;

    return (
        <div className="flex-1 p-8 bg-slate-50 text-slate-900 min-h-screen">
            <div className="max-w-full mx-auto">

                {/* Main Tabs Menu */}
                <div className="flex items-end gap-1">
                    {MAIN_TABS.map((tab) => {
                        const isActive = activeMainTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => {
                                    setActiveMainTab(tab.id);
                                    setSelectedDpFilter(undefined);
                                    setActiveSubTabId(null);

                                    if (tab.id === 'manage-my-data-products') {
                                        setActiveMainTabId('operation');
                                    } else if (tab.id === 'build-your-data-product') {
                                        setActiveMainTabId('invention');
                                    }
                                }}
                                className={`px-6 py-2.5 text-sm font-semibold rounded-t-xl transition-all border border-b-0 ${isActive
                                    ? 'bg-white border-slate-200 text-purple-700 shadow-sm border-t-2 border-t-purple-600' 
                                    : 'bg-slate-100/60 border-slate-200/80 text-slate-600 hover:text-slate-900 hover:bg-white'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Main Container */}
                <div className="border border-slate-200 bg-white rounded-r-2xl rounded-bl-2xl min-h-[600px] flex shadow-sm">
                    <SideTabMenuContainer 
                        SideTabs={activeSubTabs} 
                        activeMainTabId={activeMainTabId}
                        setActiveMainTabId={(id) => {
                            setActiveMainTabId(id);
                            setSelectedDpFilter(undefined);
                        }}
                        activeSubTabId={activeSubTabId}
                        setActiveSubTabId={handleSubTabChange}
                    />
                </div>
            </div>
        </div>
    );
}