export type Period = 'today' | 'week' | 'month' | 'year';

export type Metric = {
    availability: number;
    upstreamAvailability: number;
    consumptionMode: { name: string, value: number }[];
    accessRequests: { label: string; successful: number; }[];
};

export type DataProductMetrics = {
    today: Metric;
    week: Metric;
    month: Metric;
    year: Metric;
}

export type MonitoringData = {
    [dataProduct: string]: DataProductMetrics;
}

export type ConsumerRating = {
    [dataProduct: string]: number;
};
