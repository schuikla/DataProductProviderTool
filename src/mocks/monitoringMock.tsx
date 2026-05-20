import type { MonitoringData } from "../types/MetricsType";

export const metricsMock: MonitoringData = {
    'Customer Analytics DP': {
        today: {
            availability: 80,
            upstreamAvailability: 72,

            consumptionMode: [
                { name: 'Download', value: 60 },
                { name: 'Direct Access', value: 25 },
                { name: 'API Access', value: 15 },
            ],
        },

        week: {
            availability: 84,
            upstreamAvailability: 76,

            consumptionMode: [
                { name: 'Download', value: 54 },
                { name: 'Direct Access', value: 31 },
                { name: 'API Access', value: 15 },
            ],
        },

        month: {
            availability: 88,
            upstreamAvailability: 82,

            consumptionMode: [
                { name: 'Download', value: 49 },
                { name: 'Direct Access', value: 33 },
                { name: 'API Access', value: 18 },
            ],
        },

        year: {
            availability: 92,
            upstreamAvailability: 87,

            consumptionMode: [
                { name: 'Download', value: 42 },
                { name: 'Direct Access', value: 38 },
                { name: 'API Access', value: 20 },
            ],
        },
    },

    'Fraud Detection DP': {
        today: {
            availability: 35,
            upstreamAvailability: 41,

            consumptionMode: [
                { name: 'Download', value: 25 },
                { name: 'Direct Access', value: 45 },
                { name: 'API Access', value: 30 },
            ],
        },

        week: {
            availability: 48,
            upstreamAvailability: 52,

            consumptionMode: [
                { name: 'Download', value: 22 },
                { name: 'Direct Access', value: 48 },
                { name: 'API Access', value: 30 },
            ],
        },

        month: {
            availability: 61,
            upstreamAvailability: 63,

            consumptionMode: [
                { name: 'Download', value: 18 },
                { name: 'Direct Access', value: 50 },
                { name: 'API Access', value: 32 },
            ],
        },

        year: {
            availability: 76,
            upstreamAvailability: 74,

            consumptionMode: [
                { name: 'Download', value: 15 },
                { name: 'Direct Access', value: 52 },
                { name: 'API Access', value: 33 },
            ],
        },
    },

    'Sales Forecasting DP': {
        today: {
            availability: 67,
            upstreamAvailability: 65,

            consumptionMode: [
                { name: 'Download', value: 40 },
                { name: 'Direct Access', value: 35 },
                { name: 'API Access', value: 25 },
            ],
        },

        week: {
            availability: 73,
            upstreamAvailability: 71,

            consumptionMode: [
                { name: 'Download', value: 38 },
                { name: 'Direct Access', value: 37 },
                { name: 'API Access', value: 25 },
            ],
        },

        month: {
            availability: 81,
            upstreamAvailability: 79,

            consumptionMode: [
                { name: 'Download', value: 35 },
                { name: 'Direct Access', value: 39 },
                { name: 'API Access', value: 26 },
            ],
        },

        year: {
            availability: 90,
            upstreamAvailability: 86,

            consumptionMode: [
                { name: 'Download', value: 30 },
                { name: 'Direct Access', value: 42 },
                { name: 'API Access', value: 28 },
            ],
        },
    },
};

export const ratingMock = {
    'Customer Analytics DP': 4.5,
    'Fraud Detection DP': 3.3,
    'Sales Forecasting DP': 4.0,
};