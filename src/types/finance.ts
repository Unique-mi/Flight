export type FinanceTab =
    | "credit-ledger"
    | "credit-change-logs"
    | "sales-records";

export type FinanceStatus =
    | "Completed"
    | "Pending"
    | "Failed"
    | "Approved"
    | "Rejected"
    | "Ticketed"
    | "Cancelled"
    | "Posted"
    | "Reserved"
    | "Under reconciliation";

export interface CreditLedgerEntry {
    id: string;
    date: string;
    reference: string;
    agent: string;
    description: string;
    credit: number;
    debit: number;
    balance: number;
    status: FinanceStatus;
    subAgent?: string;
    operator?: string;
    sourceRef?: string;
    currency?: string;
}

export interface CreditChangeLog {
    id: string;
    date: string;
    agent: string;
    changeType: string;
    previousBalance: number;
    newBalance: number;
    changedBy: string;
    reason: string;
    status: FinanceStatus;
}

export type CreditChangeLogEntry = CreditChangeLog;

export interface SalesRecord {
    id: string;
    date: string;
    bookingReference: string;
    agent: string;
    passenger: string;
    route: string;
    ticketAmount: number;
    commission: number;
    status: FinanceStatus;
}