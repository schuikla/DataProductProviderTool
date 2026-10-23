import { useState } from 'react';
import { SideTabMenuContainer } from '../components/SideTabMenuContainer';
import { OperationTabContent } from '../components/DataProductAdminComponents/MyDataProduct/OperationTabContent';
import type { SideTabType } from '../types/SideTabType';
import { ReceivedRequests } from '../components/DataProductAdminComponents/MyDataProduct/ReceivedRequests';
import { SentRequests } from '../components/DataProductAdminComponents/MyDataProduct/SentRequests';
import { MetadataManager } from '../components/DataProductAdminComponents/BuildDataProduct/MetadataManager';
import { ComponentsManager } from '../components/DataProductAdminComponents/BuildDataProduct/ComponentsManager';
import { DeploymentManager } from '../components/DataProductAdminComponents/BuildDataProduct/DeploymentManager';
import { RetirementManager } from '../components/DataProductAdminComponents/MyDataProduct/RetirementManager';
import { ArchiveManager } from '../components/DataProductAdminComponents/MyDataProduct/ArchiveManager';
import { InventionTabContent } from '../components/DataProductAdminComponents/BuildDataProduct/InventionTabContent';
import { DesignTabContent } from '../components/DataProductAdminComponents/BuildDataProduct/DesignTabContent';
import { ImplementationTabContent } from '../components/DataProductAdminComponents/BuildDataProduct/ImplementationTabContent';
import { MaintenanceTabContent } from '../components/DataProductAdminComponents/MyDataProduct/MaintenanceTabContent';
import { RetirementTabContent } from '../components/DataProductAdminComponents/MyDataProduct/RetirementTabContent';
import { MyDataProducts } from '../components/DataProductAdminComponents/MyDataProduct/MyDataProducts';
import { MonitoringContent } from '../components/DataProductAdminComponents/MyDataProduct/MonitoringContent';

const MAIN_TABS = [
    { id: 'my-data-products', label: 'My Data Products' },
    { id: 'build-your-data-product', label: 'Build Your Own Data Product' },
];

const SIDE_TABS_MY_DP: SideTabType[] = [
    {
        id: 'operation', label: 'Operation', component: () => <OperationTabContent />, subTabs: [
            { id: 'my-data-products', label: 'My Data Products', component: () => <MyDataProducts onNavigateTab={(_tabName, _selectedDpName) => {}} /> },
            { id: 'received-requests', label: 'Received Requests', component: () => <ReceivedRequests /> },
            { id: 'sent-requests', label: 'Sent Requests', component: () => <SentRequests /> },
            { id: 'monitoring', label: 'Monitoring', component: () => <MonitoringContent /> },],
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
            { id: 'metadata', label: 'Metadata', component: () => <MetadataManager /> },
            { id: 'deployment', label: 'Deployment', component: () => <DeploymentManager /> },
        ]
    },
];

export function DataProductAdminTool() {
    const [activeMainTab, setActiveMainTab] = useState(MAIN_TABS[0].id);
    const activeSubTabs = activeMainTab === 'my-data-products' ? SIDE_TABS_MY_DP : SIDE_TABS_BUILD_DP;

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
                                onClick={() => setActiveMainTab(tab.id)}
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
                    <SideTabMenuContainer SideTabs={activeSubTabs} />
                </div>
            </div>
        </div>
    );
}