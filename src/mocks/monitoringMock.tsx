import type { MonitoringData } from "../types/MetricsType";

export const metricsMock: MonitoringData = {
    'Customer Analytics DP': {
        today: {
            availability: 80,
            upstreamAvailability: 72,
        },

        week: {
            availability: 84,
            upstreamAvailability: 76,
        },

        month: {
            availability: 88,
            upstreamAvailability: 82,
        },

        year: {
            availability: 92,
            upstreamAvailability: 87,
        },
    },

    'Fraud Detection DP': {
        today: {
            availability: 35,
            upstreamAvailability: 41,
        },

        week: {
            availability: 48,
            upstreamAvailability: 52,
        },

        month: {
            availability: 61,
            upstreamAvailability: 63,
        },

        year: {
            availability: 76,
            upstreamAvailability: 74,
        },
    },

    'Sales Forecasting DP': {
        today: {
            availability: 67,
            upstreamAvailability: 65,
        },

        week: {
            availability: 73,
            upstreamAvailability: 71,
        },

        month: {
            availability: 81,
            upstreamAvailability: 79,
        },

        year: {
            availability: 90,
            upstreamAvailability: 86,
        },
    },
};

export const ratingMock = {
    'Customer Analytics DP': 4.5,
    'Fraud Detection DP': 3.3,
    'Sales Forecasting DP': 4.0,
};