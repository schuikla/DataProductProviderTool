import { useState } from 'react';
import { SideTabMenuContainer } from '../components/SideTabMenuContainer';
import { MonitoringContent, OperationTabContent } from '../components/OperationTabContent';
import type { SideTabType } from '../types/SideTabType';
import { ReceivedRequests } from '../components/ReceivedRequests';
import { SentRequests } from '../components/SentRequests';

const MAIN_TABS = [
    { id: 'my-data-products', label: 'My Data Products' },
    { id: 'build-your-data-product', label: 'Build Your Own Data Product' },
];

const SIDE_TABS_MY_DP: SideTabType[] = [
    {
        id: 'operation', label: 'Operation', component: () => <OperationTabContent />, subTabs: [
            { id: 'received-requests', label: 'Received Requests', component: () => <ReceivedRequests /> },
            { id: 'sent-requests', label: 'Sent Requests', component: () => <SentRequests /> },
            { id: 'monitoring', label: 'Monitoring', component: () => <MonitoringContent /> },],
    },
    {
        id: 'maintenance', label: 'Maintenance', component: () => <div>Maintenance Content</div>, subTabs: [
            { id: 'change data product', label: 'Change Data Product', component: () => <div>Change Data Product Content</div> },]
    },
    {
        id: 'retirement', label: 'Retirement', component: () => <div>Retirement Content</div>, subTabs: [
            { id: 'retire data product', label: 'Retire Data Product', component: () => <div>Retire Data Product Content</div> },]
    },
];

const SIDE_TABS_BUILD_DP: SideTabType[] = [
    {
        id: 'invention', label: 'Invention', component: () => <div>Invention Content</div>, subTabs: [
            { id: 'draft', label: 'Draft', component: () => <div>Drafting Content</div> },
            { id: 'validate', label: 'Validate', component: () => <div>Validation Content</div> },
        ]
    },
    { id: 'design', label: 'Design', component: () => <div>Design Content</div> },
    {
        id: 'implementation', label: 'Implementation', component: () => <div>Implementation Content</div>, subTabs: [
            { id: 'components', label: 'Components', component: () => <div>Components Content</div> },
            { id: 'metadata', label: 'Metadata', component: () => <div>Metadata Content</div> },
            { id: 'deployment', label: 'Deployment', component: () => <div>Deployment Content</div> },
        ]
    },
];

export function DataProductAdminTool() {
    const [activeMainTab, setActiveMainTab] = useState(MAIN_TABS[0].id);
    const activeSubTabs = activeMainTab === 'my-data-products' ? SIDE_TABS_MY_DP : SIDE_TABS_BUILD_DP;

    return (
        <div className="flex-1 p-8 bg-gray-950 text-slate-100 min-h-screen">
            <div className="max-w-full mx-auto">

                {/* Main Tabs Menu */}
                <div className="flex items-end gap-1">
                    {MAIN_TABS.map((tab) => {
                        const isActive = activeMainTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveMainTab(tab.id)}
                                className={`px-5 py-2 text-sm font-medium rounded-t-md transition-colors border ${isActive
                                    ? 'bg-blue-500 border-blue-500 text-white'
                                    : 'bg-transparent border-slate-600 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                                    }`}
                            >
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Main Container */}
                <div className="border-t-4 border-t-blue-500 border border-slate-700 bg-slate-900 rounded-b-lg rounded-tr-  lg min-h-[600px] flex shadow-2xl">
                    <SideTabMenuContainer SideTabs={activeSubTabs} />
                </div>
            </div>
        </div>
    );
}

