export type FinanceTab =
    | "credit-ledger"
    | "credit-change-logs"
    | "sales-records";

export type FinanceStatus =
    | "Posted"
    | "Reserved"
    | "Under reconciliation"
    | "Pending"
    | "Approved"
    | "Rejected"
    | "Ticketed"
    | "Cancelled";

export type SearchField =
    | "reference"
    | "agency"
    | "sourceRef";

export interface FinanceTableRow {
    id: string;
    date: string;
    reference: string;
    agency: string;
    subAgent: string;
    operator: string;
    entryType: string;
    sourceRef: string;
    status: FinanceStatus;
    currency: string;
    amount: string;
}

export interface FinanceFiltersState {
    dateRange: string;
    referenceType: SearchField;
    search: string;
    agency: string;
    subAgent: string;
    operator: string;
    entryType: string;
    currency: string;
    status: string;
    source: string;
}

export interface FinanceSummaryItem {
    id: string;
    title: string;
    value: string;
    description: string;
    icon: import("lucide-react").LucideIcon;
}
