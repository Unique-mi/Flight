import {
    Wallet,
    LockKeyhole,
    CircleCheck,
    type LucideIcon,
} from "lucide-react";

import type { CreditChangeLogEntry } from "@/types/finance";

import type {
    CreditLedgerEntry,
    FinanceTab,
    SalesRecord,
} from "@/types/finance";

export interface FinanceSummaryItem {
    title: string;
    value: string;
    description: string;
    icon: LucideIcon;
    tone: "lime" | "green" | "red" | "blue";
}

export const financeTabs: {
    id: FinanceTab;
    label: string;
}[] = [
        {
            id: "credit-ledger",
            label: "Credit Ledger",
        },
        {
            id: "credit-change-logs",
            label: "Credit Change Logs",
        },
        {
            id: "sales-records",
            label: "Sales Records",
        },
    ];

export const financeSummary: FinanceSummaryItem[] = [
    {
        title: "Posted balance",
        value: "ETB 620,000.00",
        description: "Selam Travel & Tours wallet",
        icon: Wallet,
        tone: "lime",
    },
    {
        title: "Reserved credit",
        value: "ETB 107,500.00",
        description: "Active reservations",
        icon: LockKeyhole,
        tone: "blue",
    },
    {
        title: "Available credit",
        value: "ETB 512,500.00",
        description: "Posted − reserved",
        icon: CircleCheck,
        tone: "green",
    },
];

export const agentOptions = [
    "Selam Travel & Tours",
    "Abay Air Services",
];

export const subAgentOptions = [
    "Bole Branch Desk",
    "Piassa Travel Point",
];

export const operatorOptions = [
    "Admin User",
    "Finance Admin",
    "System",
];

export const entryTypeOptions = [
    "Admin Manual Credit",
    "Reservation",
    "Ticket Deduction",
    "Top-Up",
    "Exchange Deduction",
    "Manual credit request",
];

export const currencyOptions = ["ETB"];

export const sourceOptions = [
    "MC-0034",
    "PNR XBQWYW",
    "PNR K7T2LM",
    "SP-7715203",
    "EX-1410",
    "Pending review",
];

const ledgerTemplates: CreditLedgerEntry[] = [
    {
        id: "1",
        date: "2026-11-16T13:07:00",
        reference: "LG-90455",
        agent: "Selam Travel & Tours",
        subAgent: "—",
        description: "Admin Manual Credit",
        sourceRef: "MC-0034",
        operator: "Admin User",
        currency: "ETB",
        credit: 100000,
        debit: 0,
        balance: 620000,
        status: "Posted",
    },
    {
        id: "2",
        date: "2026-11-16T11:02:00",
        reference: "LG-90412",
        agent: "Selam Travel & Tours",
        subAgent: "Bole Branch Desk",
        description: "Reservation",
        sourceRef: "PNR XBQWYW",
        operator: "System",
        currency: "ETB",
        credit: 0,
        debit: 0,
        balance: 520000,
        status: "Reserved",
    },
    {
        id: "3",
        date: "2026-11-15T18:22:00",
        reference: "LG-90301",
        agent: "Selam Travel & Tours",
        subAgent: "Piassa Travel Point",
        description: "Ticket Deduction",
        sourceRef: "PNR K7T2LM",
        operator: "System",
        currency: "ETB",
        credit: 0,
        debit: 0,
        balance: 520000,
        status: "Posted",
    },
    {
        id: "4",
        date: "2026-11-15T14:05:00",
        reference: "LG-90266",
        agent: "Selam Travel & Tours",
        subAgent: "—",
        description: "Top-Up",
        sourceRef: "SP-7715203",
        operator: "Finance Admin",
        currency: "ETB",
        credit: 150000,
        debit: 0,
        balance: 670000,
        status: "Posted",
    },
    {
        id: "5",
        date: "2026-11-14T09:30:00",
        reference: "LG-90122",
        agent: "Abay Air Services",
        subAgent: "—",
        description: "Exchange Deduction",
        sourceRef: "EX-1410",
        operator: "System",
        currency: "ETB",
        credit: 0,
        debit: 0,
        balance: 512500,
        status: "Under reconciliation",
    },
    {
        id: "6",
        date: "2026-11-16T11:20:00",
        reference: "MC-0035",
        agent: "Abay Air Services",
        subAgent: "—",
        description: "Manual credit request",
        sourceRef: "Pending review",
        operator: "Finance Admin",
        currency: "ETB",
        credit: 0,
        debit: 0,
        balance: 512500,
        status: "Pending",
    },
];

export const creditLedgerEntries: CreditLedgerEntry[] =
    Array.from({ length: 41 }, (_, index) => {
        const template = ledgerTemplates[index % ledgerTemplates.length];
        const repeat = Math.floor(index / ledgerTemplates.length);
        const date = new Date(template.date);

        date.setDate(date.getDate() - repeat);

        return {
            ...template,
            id: String(index + 1),
            date: date.toISOString(),
            reference:
                index < ledgerTemplates.length
                    ? template.reference
                    : `LG-${String(90455 - index).padStart(5, "0")}`,
        };
    });

export const creditChangeLogs: CreditChangeLogEntry[] = [
    {
        id: "1",
        date: "2026-11-26T10:45:00",
        agent: "Shoa Travel",
        changeType: "Credit Addition",
        previousBalance: 430000,
        newBalance: 580000,
        changedBy: "Admin User",
        reason: "Manual credit top-up",
        status: "Approved",
    },
    {
        id: "2",
        date: "2026-11-25T14:20:00",
        agent: "Abyssinia Tours",
        changeType: "Credit Deduction",
        previousBalance: 370000,
        newBalance: 325000,
        changedBy: "System",
        reason: "Booking payment",
        status: "Approved",
    },
    {
        id: "3",
        date: "2026-11-24T09:15:00",
        agent: "Highland Travel",
        changeType: "Credit Adjustment",
        previousBalance: 335000,
        newBalance: 410000,
        changedBy: "Finance Admin",
        reason: "Balance correction",
        status: "Approved",
    },
    {
        id: "4",
        date: "2026-11-23T16:30:00",
        agent: "Blue Nile Holidays",
        changeType: "Credit Deduction",
        previousBalance: 200000,
        newBalance: 172000,
        changedBy: "System",
        reason: "Ticket booking",
        status: "Pending",
    },
    {
        id: "5",
        date: "2026-11-22T11:05:00",
        agent: "Ethiopian Star Tours",
        changeType: "Credit Addition",
        previousBalance: 490000,
        newBalance: 690000,
        changedBy: "Admin User",
        reason: "Bank transfer",
        status: "Approved",
    },
];

export const salesRecords: SalesRecord[] = [
    {
        id: "1",
        date: "2026-11-26T10:45:00",
        bookingReference: "BK-2026-00821",
        agent: "Shoa Travel",
        passenger: "Abebe Kebede",
        route: "ADD → DXB",
        ticketAmount: 85000,
        commission: 4250,
        status: "Ticketed",
    },
    {
        id: "2",
        date: "2026-11-25T14:20:00",
        bookingReference: "BK-2026-00820",
        agent: "Abyssinia Tours",
        passenger: "Sara Tesfaye",
        route: "ADD → NBO",
        ticketAmount: 62000,
        commission: 3100,
        status: "Ticketed",
    },
    {
        id: "3",
        date: "2026-11-24T09:15:00",
        bookingReference: "BK-2026-00819",
        agent: "Highland Travel",
        passenger: "Dawit Alemu",
        route: "ADD → IST",
        ticketAmount: 112000,
        commission: 5600,
        status: "Pending",
    },
    {
        id: "4",
        date: "2026-11-23T16:30:00",
        bookingReference: "BK-2026-00818",
        agent: "Blue Nile Holidays",
        passenger: "Mekdes Girma",
        route: "ADD → JED",
        ticketAmount: 74000,
        commission: 3700,
        status: "Cancelled",
    },
    {
        id: "5",
        date: "2026-11-22T11:05:00",
        bookingReference: "BK-2026-00817",
        agent: "Ethiopian Star Tours",
        passenger: "Samuel Bekele",
        route: "ADD → LHR",
        ticketAmount: 145000,
        commission: 7250,
        status: "Ticketed",
    },
    {
        id: "6",
        date: "2026-11-21T13:40:00",
        bookingReference: "BK-2026-00816",
        agent: "Shoa Travel",
        passenger: "Hana Worku",
        route: "ADD → CAI",
        ticketAmount: 58000,
        commission: 2900,
        status: "Ticketed",
    },
];