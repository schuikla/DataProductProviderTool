import { useState } from "react";


export function OperationTabContent() {
    const [filter, setFilter] = useState("All");

    return (
        <div className="flex flex-col xl:flex-row gap-8 w-full h-full">
            {/* Requests Container */}
            <div className="flex-1 flex flex-col min-w-[600px]">

                {/* Tabel header (dropdown filter) */}
                <div className="mb-6 w-48">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-600 text-slate-200 text-sm rounded px-3 py-2 focus:outline-none focus:border-blue-500"
                    >
                        {FILTER_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                </div>

                <h3 className="text-lg font-medium text-slate-100 mb-3">Requests</h3>

                {/* Tabel */}
                <div className="border border-slate-700 rounded-md overflow-hidden bg-slate-950">
                    <table className="w-full text-sm text-left border-collapse">
                        <thead className="bg-slate-900 text-slate-200">
                            <tr>
                                <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-28">Date</th>
                                <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-40">Sender</th>
                                <th className="px-4 py-3 font-semibold border-b border-r border-slate-700 w-36">Type</th>
                                <th className="px-4 py-3 font-semibold border-b border-r border-slate-700">Subject</th>
                                <th className="px-4 py-3 font-semibold border-b border-slate-700 w-32">Status</th>
                            </tr>
                        </thead>
                        <tbody className="text-slate-300">
                            {MOCK_REQUESTS.filter((req) => req.dp === filter || filter === 'All').map((req) => (
                                <tr key={req.id} className="hover:bg-slate-800/50 transition-colors">
                                    <td className="px-4 py-3 border-b border-r border-slate-700">{req.date}</td>
                                    <td className="px-4 py-3 border-b border-r border-slate-700">{req.sender}</td>
                                    <td className="px-4 py-3 border-b border-r border-slate-700">{req.type}</td>
                                    <td className="px-4 py-3 border-b border-r border-slate-700 truncate max-w-[300px]">
                                        {req.subject}
                                    </td>
                                    <td className="px-4 py-3 border-b border-slate-700">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${req.status === 'Pending'
                                                ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20'
                                                : req.status === 'Answered'
                                                    ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                                                    : req.status === 'Draft'
                                                        ? 'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                                                        : 'bg-gray-500/10 text-gray-500 border border-gray-500/20'
                                            }`}>
                                            {req.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* TODO: Monitoring Container */}
            <div className="w-full xl:w-[400px] 2xl:w-[550px] border-slate-700 rounded-lg p-6 flex items-center justify-center text-slate-500">
                <p>Monitoring</p>
            </div>
        </div>
    );
}

const MOCK_REQUESTS = [
    {
        id: '1',
        date: '27.04.2026',
        sender: 'Laura Schuiki',
        type: 'New DP',
        dp: 'General',
        subject: 'Need new DP for my super important use case',
        status: 'Pending',
    },
    {
        id: '2',
        date: '26.04.2026',
        sender: 'Leonard Labes',
        type: 'General Inquiry',
        dp: 'General',
        subject: 'Do you have data on preprocessing for ML models',
        status: 'Answered',
    },
    {
        id: '3',
        date: '25.04.2026',
        sender: 'Marina Costa',
        type: 'Access Request',
        dp: 'Customer Analytics DP',
        subject: 'Requesting access to historical churn datasets',
        status: 'Pending',
    },
    {
        id: '4',
        date: '24.04.2026',
        sender: 'Daniel Fischer',
        type: 'Bug Report',
        dp: 'Fraud Detection DP',
        subject: 'Dataset export is failing for large CSV files',
        status: 'Draft',
    },
    {
        id: '5',
        date: '23.04.2026',
        sender: 'Alicia Romero',
        type: 'Update Request',
        dp: 'Sales Forecasting DP',
        subject: 'Need refreshed Q2 sales predictions',
        status: 'Answered',
    },
    {
        id: '6',
        date: '22.04.2026',
        sender: 'Tom Becker',
        type: 'New DP',
        dp: 'General',
        subject: 'Proposal for a new logistics optimization DP',
        status: 'Pending',
    },
    {
        id: '7',
        date: '21.04.2026',
        sender: 'Sophie Muller',
        type: 'Data Quality',
        dp: 'Customer Analytics DP',
        subject: 'Several records are missing customer segments',
        status: 'Draft',
    },
    {
        id: '8',
        date: '20.04.2026',
        sender: 'Ricardo Mendes',
        type: 'General Inquiry',
        dp: 'General',
        subject: 'How often are the public datasets updated?',
        status: 'Answered',
    },
    {
        id: '9',
        date: '19.04.2026',
        sender: 'Nina Hartmann',
        type: 'Access Request',
        dp: 'Fraud Detection DP',
        subject: 'Need temporary analyst access for audit purposes',
        status: 'Pending',
    },
    {
        id: '10',
        date: '18.04.2026',
        sender: 'Ethan Walker',
        type: 'Feature Request',
        dp: 'Sales Forecasting DP',
        subject: 'Would like API support for automated reporting',
        status: 'Draft',
    },
];

const FILTER_OPTIONS = MOCK_REQUESTS.reduce((options, req) => {
    if (!options.includes(req.dp)) {
        options.push(req.dp);
    }
    return options;
}, ['All']);