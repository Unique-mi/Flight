import {
    AlertTriangle,
    History,
    Banknote,
    Ticket,
    CircleCheck,
    Clock,
    Plane,
    Globe,
    Building2,
    Users,
} from "lucide-react";

import type {
    MetricCardData,
    ExceptionCardData,
    StatusBreakdownData,
} from "@/types/dashboard";

// Exception Monitoring
export const exceptionMetrics: ExceptionCardData[] = [
    {
        title: "Paid / Not Issued",
        value: 7,
        description: "Ticketing failed after payment",
        icon: AlertTriangle,
    },
    {
        title: "Not Followed Up",
        value: 3,
        description: "Over 15-min SLA, no remarks",
        icon: History,
    },
];

// Sales & Volume
export const salesMetrics: MetricCardData[] = [
    {
        title: "Total Sales",
        value: "ETB 4,812,930.00",
        description: "Across all bookings",
        icon: Banknote,
    },
    {
        title: "All Bookings",
        value: "1,284",
        description: "All operational states",
        icon: Ticket,
    },
];

// Payment Status
export const paymentMetrics: MetricCardData[] = [
    {
        title: "Paid Bookings",
        value: "962",
        description: "Payment verified",
        icon: CircleCheck,
    },
    {
        title: "Pending Bookings",
        value: "214",
        description: "Awaiting bank or wallet confirmation",
        icon: Clock,
    },
];

// Route Scope
export const routeMetrics: MetricCardData[] = [
    {
        title: "Domestic Bookings",
        value: "503",
        description: "Domestic / local routes",
        icon: Plane,
    },
    {
        title: "International Bookings",
        value: "781",
        description: "International routes",
        icon: Globe,
    },
];

// Parent Agency Statistics
export const parentAgencyMetrics: MetricCardData[] = [
    {
        title: "Total agents",
        value: "48",
        description: "Current accounts · not period-based",
        icon: Building2,
    },
];

// Parent Agency Status
export const parentAgencyStatus: StatusBreakdownData = {
    title: "By status",
    total: 48,
    items: [
        { label: "Pending activation", count: 5, tone: "warning" },
        { label: "Active", count: 38, tone: "success" },
        { label: "Suspended", count: 3, tone: "danger" },
        { label: "Inactive", count: 2, tone: "muted" },
    ],
};

// Sub-agent Statistics
export const subAgentMetrics: MetricCardData[] = [
    {
        title: "Total sub-agents",
        value: "212",
        description: "Current accounts · not period-based",
        icon: Users,
    },
];

// Sub-agent Status
export const subAgentStatus: StatusBreakdownData = {
    title: "By status",
    total: 212,
    items: [
        { label: "Pending approval", count: 9, tone: "warning" },
        {
            label: "Invited / awaiting activation",
            count: 14,
            tone: "info",
        },
        { label: "Active", count: 171, tone: "success" },
        { label: "Suspended", count: 11, tone: "danger" },
        { label: "Inactive", count: 7, tone: "muted" },
    ],
};
