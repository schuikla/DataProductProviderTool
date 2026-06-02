import type { MonitoringData } from "../types/MetricsType";

export const metricsMock: MonitoringData = {
    'Customer Analytics DP': {
        today: {
            availability: 80,
            upstreamAvailability: 72,
            accessRequests: { successful: 45, total: 50 },
            consumptionMode: [
                { name: 'Download', value: 60 },
                { name: 'Direct Access', value: 25 },
                { name: 'API Access', value: 15 },
            ],
        },
        week: {
            availability: 84,
            upstreamAvailability: 76,
            accessRequests: { successful: 310, total: 350 },
            consumptionMode: [
                { name: 'Download', value: 54 },
                { name: 'Direct Access', value: 31 },
                { name: 'API Access', value: 15 },
            ],
        },
        month: {
            availability: 88,
            upstreamAvailability: 82,
            accessRequests: { successful: 1250, total: 1400 },
            consumptionMode: [
                { name: 'Download', value: 49 },
                { name: 'Direct Access', value: 33 },
                { name: 'API Access', value: 18 },
            ],
        },
        year: {
            availability: 92,
            upstreamAvailability: 87,
            accessRequests: { successful: 15000, total: 16500 },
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
            accessRequests: { successful: 80, total: 120 },
            consumptionMode: [
                { name: 'Download', value: 25 },
                { name: 'Direct Access', value: 45 },
                { name: 'API Access', value: 30 },
            ],
        },
        week: {
            availability: 48,
            upstreamAvailability: 52,
            accessRequests: { successful: 480, total: 800 },
            consumptionMode: [
                { name: 'Download', value: 22 },
                { name: 'Direct Access', value: 48 },
                { name: 'API Access', value: 30 },
            ],
        },
        month: {
            availability: 61,
            upstreamAvailability: 63,
            accessRequests: { successful: 2100, total: 3500 },
            consumptionMode: [
                { name: 'Download', value: 18 },
                { name: 'Direct Access', value: 50 },
                { name: 'API Access', value: 32 },
            ],
        },
        year: {
            availability: 76,
            upstreamAvailability: 74,
            accessRequests: { successful: 25000, total: 38000 },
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
            accessRequests: { successful: 120, total: 130 },
            consumptionMode: [
                { name: 'Download', value: 40 },
                { name: 'Direct Access', value: 35 },
                { name: 'API Access', value: 25 },
            ],
        },
        week: {
            availability: 73,
            upstreamAvailability: 71,
            accessRequests: { successful: 850, total: 950 },
            consumptionMode: [
                { name: 'Download', value: 38 },
                { name: 'Direct Access', value: 37 },
                { name: 'API Access', value: 25 },
            ],
        },
        month: {
            availability: 81,
            upstreamAvailability: 79,
            accessRequests: { successful: 3800, total: 4200 },
            consumptionMode: [
                { name: 'Download', value: 35 },
                { name: 'Direct Access', value: 39 },
                { name: 'API Access', value: 26 },
            ],
        },
        year: {
            availability: 90,
            upstreamAvailability: 86,
            accessRequests: { successful: 48000, total: 52000 },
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