import type { MonitoringData } from "../types/MetricsType";

export const monitoringMock: MonitoringData = {
    'Customer Analytics DP': {
        today: {
            availability: 80,
            consumerRating: 4.2,
            upstreamAvailability: 72,
        },

        week: {
            availability: 84,
            consumerRating: 4.3,
            upstreamAvailability: 76,
        },

        month: {
            availability: 88,
            consumerRating: 4.5,
            upstreamAvailability: 82,
        },

        year: {
            availability: 92,
            consumerRating: 4.7,
            upstreamAvailability: 87,
        },
    },

    'Fraud Detection DP': {
        today: {
            availability: 35,
            consumerRating: 2.8,
            upstreamAvailability: 41,
        },

        week: {
            availability: 48,
            consumerRating: 3.1,
            upstreamAvailability: 52,
        },

        month: {
            availability: 61,
            consumerRating: 3.5,
            upstreamAvailability: 63,
        },

        year: {
            availability: 76,
            consumerRating: 4.0,
            upstreamAvailability: 74,
        },
    },

    'Sales Forecasting DP': {
        today: {
            availability: 67,
            consumerRating: 3.7,
            upstreamAvailability: 65,
        },

        week: {
            availability: 73,
            consumerRating: 3.9,
            upstreamAvailability: 71,
        },

        month: {
            availability: 81,
            consumerRating: 4.2,
            upstreamAvailability: 79,
        },

        year: {
            availability: 90,
            consumerRating: 4.6,
            upstreamAvailability: 86,
        },
    },
};