export type Period = 'today' | 'week' | 'month' | 'year';

export type Metric = {
    availability: number;
    consumerRating: number;
    upstreamAvailability: number;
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