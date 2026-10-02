export type Period = 'today' | 'week' | 'month' | 'year';

export type Metric = {
    availability: number;
    completeness: number;
    consumptionMode: { name: string, value: number }[];
    accessRequests: { label: string; value: number; }[];
};

export type DataProductMetrics = {
    today: Metric;
    week: Metric;
    month: Metric;
    year: Metric;
}

export type MonitoringData = {
    [dataProduct: string]: {
        [versionNumber: string]: DataProductMetrics;
    }
}

export type ConsumerRating = {
    [dataProduct: string]: {
        [versionNumber: string]: number;
    };
};

export function generateEmptyMetrics(): DataProductMetrics {
    return {
        today: {
            availability: 0,
            completeness: 0,
            accessRequests: [
                { label: "00:00", value: 0 }, { label: "06:00", value: 0 }, 
                { label: "12:00", value: 0 }, { label: "18:00", value: 0 }
            ],
            consumptionMode: [
                { name: "Download", value: 0 }, 
                { name: "Direct Access", value: 0 }, 
                { name: "API Access", value: 0 }
            ]
        },
        week: {
            availability: 0,
            completeness: 0,
            accessRequests: [
                { label: "Mon", value: 0 }, { label: "Tue", value: 0 }, { label: "Wed", value: 0 }, 
                { label: "Thu", value: 0 }, { label: "Fri", value: 0 }, { label: "Sat", value: 0 }, { label: "Sun", value: 0 }
            ],
            consumptionMode: [
                { name: "Download", value: 0 }, { name: "Direct Access", value: 0 }, { name: "API Access", value: 0 }
            ]
        },
        month: {
            availability: 0,
            completeness: 0,
            accessRequests: [
                { label: "Week 1", value: 0 }, { label: "Week 2", value: 0 }, 
                { label: "Week 3", value: 0 }, { label: "Week 4", value: 0 }
            ],
            consumptionMode: [
                { name: "Download", value: 0 }, { name: "Direct Access", value: 0 }, { name: "API Access", value: 0 }
            ]
        },
        year: {
            availability: 0,
            completeness: 0,
            accessRequests: [
                { label: "Q1", value: 0 }, { label: "Q2", value: 0 }, 
                { label: "Q3", value: 0 }, { label: "Q4", value: 0 }
            ],
            consumptionMode: [
                { name: "Download", value: 0 }, { name: "Direct Access", value: 0 }, { name: "API Access", value: 0 }
            ]
        }
    };
}