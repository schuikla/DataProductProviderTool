import type { MonitoringData, Period } from "../types/MetricsType";

const generateTimeSeries = (period: Period, baseValue: number) => {
    const labelsConfig = {
        today: Array.from({ length: 24 }, (_, i) => `${i.toString().padStart(2, '0')}:00`),
        week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        month: Array.from({ length: 30 }, (_, i) => `${i + 1}`),
        year: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
    };

    return labelsConfig[period].map((label, index) => ({
        label,
        successful: Math.floor(baseValue + (baseValue * 0.3 * Math.sin(index)))
    }));
};

export const metricsMock: MonitoringData = {
    'Customer Analytics DP': {
        today: {
            availability: 80,
            upstreamAvailability: 72,
            accessRequests: generateTimeSeries('today', 45), // Base de 45 acessos por hora
            consumptionMode: [
                { name: 'Download', value: 60 }, { name: 'Direct Access', value: 25 }, { name: 'API Access', value: 15 },
            ],
        },
        week: {
            availability: 84,
            upstreamAvailability: 76,
            accessRequests: generateTimeSeries('week', 310), // Base de 310 por dia
            consumptionMode: [
                { name: 'Download', value: 54 }, { name: 'Direct Access', value: 31 }, { name: 'API Access', value: 15 },
            ],
        },
        month: {
            availability: 88,
            upstreamAvailability: 82,
            accessRequests: generateTimeSeries('month', 1250),
            consumptionMode: [
                { name: 'Download', value: 49 }, { name: 'Direct Access', value: 33 }, { name: 'API Access', value: 18 },
            ],
        },
        year: {
            availability: 92,
            upstreamAvailability: 87,
            accessRequests: generateTimeSeries('year', 15000),
            consumptionMode: [
                { name: 'Download', value: 42 }, { name: 'Direct Access', value: 38 }, { name: 'API Access', value: 20 },
            ],
        },
    },

    'Fraud Detection DP': {
        today: {
            availability: 35,
            upstreamAvailability: 41,
            accessRequests: generateTimeSeries('today', 80),
            consumptionMode: [
                { name: 'Download', value: 25 }, { name: 'Direct Access', value: 45 }, { name: 'API Access', value: 30 },
            ],
        },
        week: {
            availability: 48,
            upstreamAvailability: 52,
            accessRequests: generateTimeSeries('week', 480),
            consumptionMode: [
                { name: 'Download', value: 22 }, { name: 'Direct Access', value: 48 }, { name: 'API Access', value: 30 },
            ],
        },
        month: {
            availability: 61,
            upstreamAvailability: 63,
            accessRequests: generateTimeSeries('month', 2100),
            consumptionMode: [
                { name: 'Download', value: 18 }, { name: 'Direct Access', value: 50 }, { name: 'API Access', value: 32 },
            ],
        },
        year: {
            availability: 76,
            upstreamAvailability: 74,
            accessRequests: generateTimeSeries('year', 25000),
            consumptionMode: [
                { name: 'Download', value: 15 }, { name: 'Direct Access', value: 52 }, { name: 'API Access', value: 33 },
            ],
        },
    },

    'Sales Forecasting DP': {
        today: {
            availability: 67,
            upstreamAvailability: 65,
            accessRequests: generateTimeSeries('today', 120),
            consumptionMode: [
                { name: 'Download', value: 40 }, { name: 'Direct Access', value: 35 }, { name: 'API Access', value: 25 },
            ],
        },
        week: {
            availability: 73,
            upstreamAvailability: 71,
            accessRequests: generateTimeSeries('week', 850),
            consumptionMode: [
                { name: 'Download', value: 38 }, { name: 'Direct Access', value: 37 }, { name: 'API Access', value: 25 },
            ],
        },
        month: {
            availability: 81,
            upstreamAvailability: 79,
            accessRequests: generateTimeSeries('month', 3800),
            consumptionMode: [
                { name: 'Download', value: 35 }, { name: 'Direct Access', value: 39 }, { name: 'API Access', value: 26 },
            ],
        },
        year: {
            availability: 90,
            upstreamAvailability: 86,
            accessRequests: generateTimeSeries('year', 48000),
            consumptionMode: [
                { name: 'Download', value: 30 }, { name: 'Direct Access', value: 42 }, { name: 'API Access', value: 28 },
            ],
        },
    },
};

export const ratingMock = {
    'Customer Analytics DP': 4.5,
    'Fraud Detection DP': 3.3,
    'Sales Forecasting DP': 4.0,
};