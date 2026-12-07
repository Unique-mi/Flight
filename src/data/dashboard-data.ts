import {
    AlertTriangle,
    History,
    Banknote,
    Ticket,
    CheckCircle2,
    Clock,
    Plane,
    Globe,
    Building2,
    Users,
} from "lucide-react";

import type { DashboardMetric, DashboardStatus } from "@/types/dashboard";

export const paidNotIssuedTickets = [
    { id: "TF-24081", route: "ADD → LIV" },
    { id: "TF-34235", route: "ADD → PAR" },
    { id: "TF-76644", route: "ADD → TOK" },
    { id: "TF-09998", route: "ADD → STO" },
    { id: "TF-12230", route: "ADD → BAR" },
    { id: "TF-55432", route: "ADD → MAD" },
    { id: "TF-86420", route: "ADD → COM" },
];

export const exceptionMetrics: DashboardMetric[] = [
    {
        id: "paid-not-issued",
        title: "Paid / Not Issued",
        value: "7",
        description: "Ticketing failed after payment",
        icon: AlertTriangle,
        type: "danger",
    },
    {
        id: "not-followed-up",
        title: "Not Followed Up",
        value: "3",
        description: "Over 15-min SLA, no remarks",
        icon: History,
        type: "danger",
    },
];

export const salesMetrics: DashboardMetric[] = [
    {
        id: "total-sales",
        title: "Total Sales",
        value: "ETB 4,812,930.00",
        description: "Across all bookings",
        icon: Banknote,
    },
    {
        id: "all-bookings",
        title: "All Bookings",
        value: "1,284",
        description: "All operational states",
        icon: Ticket,
    },
];

export const paymentMetrics: DashboardMetric[] = [
    {
        id: "paid-bookings",
        title: "Paid Bookings",
        value: "962",
        description: "Payment verified",
        icon: CheckCircle2,
    },
    {
        id: "pending-bookings",
        title: "Pending Bookings",
        value: "214",
        description: "Awaiting bank or wallet confirmation",
        icon: Clock,
    },
];

export const routeMetrics: DashboardMetric[] = [
    {
        id: "domestic-bookings",
        title: "Domestic Bookings",
        value: "503",
        description: "Domestic / local routes",
        icon: Plane,
    },
    {
        id: "international-bookings",
        title: "International Bookings",
        value: "781",
        description: "International routes",
        icon: Globe,
    },
];

export const agentMetrics: DashboardMetric[] = [
    {
        id: "total-agents",
        title: "Total agents",
        value: "48",
        description: "Current accounts · not period-based",
        icon: Building2,
        size: "large",
    },
];

export const subAgentMetrics: DashboardMetric[] = [
    {
        id: "total-sub-agents",
        title: "Total sub-agents",
        value: "212",
        description: "Current accounts · not period-based",
        icon: Users,
        size: "large",
    },
];

export const agentStatuses: DashboardStatus[] = [
    {
        id: "pending-activation",
        label: "Pending activation",
        count: 5,
        badgeClass: "border-amber-600 bg-amber-950/50 text-amber-400",
    },
    {
        id: "active",
        label: "Active",
        count: 38,
        badgeClass: "border-green-700 bg-green-950/40 text-green-400",
    },
    {
        id: "suspended",
        label: "Suspended",
        count: 3,
        badgeClass: "border-red-700 bg-red-950/40 text-red-400",
    },
    {
        id: "inactive",
        label: "Inactive",
        count: 2,
        badgeClass: "border-[#454545] bg-[#202020] text-[#c0c0c0]",
    },
];

export const subAgentStatuses: DashboardStatus[] = [
    {
        id: "pending-approval",
        label: "Pending approval",
        count: 9,
        badgeClass: "border-amber-600 bg-amber-950/50 text-amber-400",
    },
    {
        id: "awaiting-activation",
        label: "Invited / awaiting activation",
        count: 14,
        badgeClass: "border-blue-700 bg-blue-950/40 text-blue-400",
    },
    {
        id: "active",
        label: "Active",
        count: 171,
        badgeClass: "border-green-700 bg-green-950/40 text-green-400",
    },
    {
        id: "suspended",
        label: "Suspended",
        count: 11,
        badgeClass: "border-red-700 bg-red-950/40 text-red-400",
    },
    {
        id: "inactive",
        label: "Inactive",
        count: 7,
        badgeClass: "border-[#454545] bg-[#202020] text-[#c0c0c0]",
    },
];

export const subAgentAgencyData = {
    "All parent agencies": subAgentStatuses,
    "Selam Travel & Tours": [
        { ...subAgentStatuses[0], count: 3 },
        { ...subAgentStatuses[1], count: 5 },
        { ...subAgentStatuses[2], count: 59 },
        { ...subAgentStatuses[3], count: 3 },
        { ...subAgentStatuses[4], count: 2 },
    ],
    "Abay Air Services": [
        { ...subAgentStatuses[0], count: 2 },
        { ...subAgentStatuses[1], count: 3 },
        { ...subAgentStatuses[2], count: 39 },
        { ...subAgentStatuses[3], count: 3 },
        { ...subAgentStatuses[4], count: 2 },
    ],
};