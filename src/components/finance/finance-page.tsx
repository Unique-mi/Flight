"use client";

import { useMemo, useState } from "react";

import {
    agentOptions,
    subAgentOptions,
    operatorOptions,
    entryTypeOptions,
    currencyOptions,
    sourceOptions,
    creditChangeLogs,
    creditLedgerEntries,
    financeSummary,
    salesRecords,
} from "@/data/finance-records";

import type {
    FinanceTab,
    CreditChangeLogEntry,
} from "@/types/finance";

import { FinanceTabs } from "./finance-tabs";
import { LedgerToolbar } from "./ledger-toolbar";
import { LedgerFilters } from "./ledger-filters";
import { SummaryCard } from "./summary-card";
import { LedgerTable } from "./ledger-table";
import { LedgerPagination } from "./ledger-pagination";

const PAGE_SIZE = 6;

const statusOptions: Record<FinanceTab, string[]> = {
    "credit-ledger": [
        "Posted",
        "Reserved",
        "Under reconciliation",
        "Pending",
    ],
    "credit-change-logs": ["Approved", "Pending", "Rejected"],
    "sales-records": ["Ticketed", "Pending", "Cancelled"],
};

function matchesDateRange(dateValue: string, range: string) {
    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) return false;
    if (range === "all") return true;

    if (range === "nov-16") {
        return (
            date >= new Date("2026-11-01T00:00:00") &&
            date <= new Date("2026-11-16T23:59:59")
        );
    }

    const days = Number(range);
    if (!Number.isFinite(days)) return true;

    const today = new Date();
    const start = new Date(today);
    start.setDate(start.getDate() - days + 1);
    start.setHours(0, 0, 0, 0);
    today.setHours(23, 59, 59, 999);

    return date >= start && date <= today;
}

function toCSVValue(value: string | number) {
    let result = String(value);

    // Protect spreadsheet exports from formula interpretation.
    if (typeof value === "string" && /^[\s]*[=+\-@]/.test(value)) {
        result = `'${result}`;
    }

    return `"${result.replace(/"/g, '""')}"`;
}

export function FinancePage() {
    const [activeTab, setActiveTab] =
        useState<FinanceTab>("credit-ledger");

    const [search, setSearch] = useState("");
    const [referenceType, setReferenceType] = useState("reference");

    const [selectedAgent, setSelectedAgent] = useState("all");
    const [selectedSubAgent, setSelectedSubAgent] = useState("all");
    const [selectedOperator, setSelectedOperator] = useState("all");
    const [selectedEntryType, setSelectedEntryType] = useState("all");
    const [selectedCurrency, setSelectedCurrency] = useState("all");
    const [selectedStatus, setSelectedStatus] = useState("all");
    const [selectedSource, setSelectedSource] = useState("all");
    const [dateRange, setDateRange] = useState("nov-16");

    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(PAGE_SIZE);

    const filteredLedger = useMemo(() => {
        const query = search.trim().toLowerCase();

        return creditLedgerEntries.filter((entry) => {
            const searchableValue =
                referenceType === "reference"
                    ? entry.reference
                    : referenceType === "source"
                        ? entry.sourceRef ?? ""
                        : JSON.stringify(entry);

            const matchesSearch =
                !query || searchableValue.toLowerCase().includes(query);

            return (
                matchesSearch &&
                (selectedAgent === "all" || entry.agent === selectedAgent) &&
                (selectedSubAgent === "all" ||
                    entry.subAgent === selectedSubAgent) &&
                (selectedOperator === "all" ||
                    entry.operator === selectedOperator) &&
                (selectedEntryType === "all" ||
                    entry.description === selectedEntryType) &&
                (selectedCurrency === "all" ||
                    entry.currency === selectedCurrency) &&
                (selectedStatus === "all" ||
                    entry.status === selectedStatus) &&
                (selectedSource === "all" ||
                    entry.sourceRef === selectedSource) &&
                matchesDateRange(entry.date, dateRange)
            );
        });
    }, [
        search,
        referenceType,
        selectedAgent,
        selectedSubAgent,
        selectedOperator,
        selectedEntryType,
        selectedCurrency,
        selectedStatus,
        selectedSource,
        dateRange,
    ]);

    const filteredChangeLogs = useMemo(
        () =>
            creditChangeLogs.filter((entry: CreditChangeLogEntry) => {
                const query = search.trim().toLowerCase();

                return (
                    (!query ||
                        JSON.stringify(entry).toLowerCase().includes(query)) &&
                    (selectedAgent === "all" || entry.agent === selectedAgent) &&
                    (selectedStatus === "all" || entry.status === selectedStatus) &&
                    matchesDateRange(entry.date, dateRange)
                );
            }),
        [search, selectedAgent, selectedStatus, dateRange]
    );

    const filteredSales = useMemo(
        () =>
            salesRecords.filter((entry) => {
                const query = search.trim().toLowerCase();

                return (
                    (!query ||
                        JSON.stringify(entry).toLowerCase().includes(query)) &&
                    (selectedAgent === "all" || entry.agent === selectedAgent) &&
                    (selectedStatus === "all" ||
                        entry.status === selectedStatus) &&
                    matchesDateRange(entry.date, dateRange)
                );
            }),
        [search, selectedAgent, selectedStatus, dateRange]
    );

    const totalItems =
        activeTab === "credit-ledger"
            ? filteredLedger.length
            : activeTab === "credit-change-logs"
                ? filteredChangeLogs.length
                : filteredSales.length;

    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
    const currentPage = Math.min(page, totalPages);

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    const paginatedLedger = filteredLedger.slice(startIndex, endIndex);
    const paginatedChangeLogs = filteredChangeLogs.slice(
        startIndex,
        endIndex
    );
    const paginatedSales = filteredSales.slice(startIndex, endIndex);

    const hasActiveFilters =
        search !== "" ||
        selectedAgent !== "all" ||
        selectedSubAgent !== "all" ||
        selectedOperator !== "all" ||
        selectedEntryType !== "all" ||
        selectedCurrency !== "all" ||
        selectedStatus !== "all" ||
        selectedSource !== "all" ||
        dateRange !== "nov-16";

    function clearFilters() {
        setSearch("");
        setReferenceType("reference");
        setSelectedAgent("all");
        setSelectedSubAgent("all");
        setSelectedOperator("all");
        setSelectedEntryType("all");
        setSelectedCurrency("all");
        setSelectedStatus("all");
        setSelectedSource("all");
        setDateRange("nov-16");
        setPage(1);
    }

    function changeTab(tab: FinanceTab) {
        setActiveTab(tab);
        clearFilters();
    }

    function exportRecords() {
        let headers: string[] = [];
        let rows: (string | number)[][] = [];

        if (activeTab === "credit-ledger") {
            headers = [
                "Date & Time",
                "Ledger Ref",
                "Agency",
                "Sub-agent",
                "Entry Type",
                "Source Ref",
                "Status",
                "Currency",
                "Credit Amount",
            ];

            rows = filteredLedger.map((entry) => [
                entry.date,
                entry.reference,
                entry.agent,
                entry.subAgent ?? "—",
                entry.description,
                entry.sourceRef ?? "—",
                entry.status,
                entry.currency ?? "ETB",
                entry.credit,
            ]);
        } else if (activeTab === "credit-change-logs") {
            headers = [
                "Date",
                "Agent",
                "Change Type",
                "Previous Balance",
                "New Balance",
                "Changed By",
                "Reason",
                "Status",
            ];

            rows = filteredChangeLogs.map((entry) => [
                entry.date,
                entry.agent,
                entry.changeType,
                entry.previousBalance,
                entry.newBalance,
                entry.changedBy,
                entry.reason,
                entry.status,
            ]);
        } else {
            headers = [
                "Date",
                "Booking Reference",
                "Agent",
                "Passenger",
                "Route",
                "Ticket Amount",
                "Commission",
                "Status",
            ];

            rows = filteredSales.map((entry) => [
                entry.date,
                entry.bookingReference,
                entry.agent,
                entry.passenger,
                entry.route,
                entry.ticketAmount,
                entry.commission,
                entry.status,
            ]);
        }

        const csv = [
            headers.map(toCSVValue).join(","),
            ...rows.map((row) => row.map(toCSVValue).join(",")),
        ].join("\r\n");

        const blob = new Blob(["\uFEFF", csv], {
            type: "text/csv;charset=utf-8;",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${activeTab}-${new Date()
            .toISOString()
            .slice(0, 10)}.csv`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        window.setTimeout(() => URL.revokeObjectURL(url), 0);
    }

    return (
        <div className="w-full min-w-0 space-y-6">
            <LedgerToolbar onExport={exportRecords} />

            <FinanceTabs
                activeTab={activeTab}
                onTabChange={changeTab}
            />

            <LedgerFilters
                search={search}
                onSearchChange={(value) => {
                    setSearch(value);
                    setPage(1);
                }}
                referenceType={referenceType}
                onReferenceTypeChange={setReferenceType}
                selectedAgent={selectedAgent}
                onAgentChange={(value) => {
                    setSelectedAgent(value);
                    setPage(1);
                }}
                selectedSubAgent={selectedSubAgent}
                onSubAgentChange={(value) => {
                    setSelectedSubAgent(value);
                    setPage(1);
                }}
                selectedOperator={selectedOperator}
                onOperatorChange={(value) => {
                    setSelectedOperator(value);
                    setPage(1);
                }}
                selectedEntryType={selectedEntryType}
                onEntryTypeChange={(value) => {
                    setSelectedEntryType(value);
                    setPage(1);
                }}
                selectedCurrency={selectedCurrency}
                onCurrencyChange={(value) => {
                    setSelectedCurrency(value);
                    setPage(1);
                }}
                selectedStatus={selectedStatus}
                onStatusChange={(value) => {
                    setSelectedStatus(value);
                    setPage(1);
                }}
                selectedSource={selectedSource}
                onSourceChange={(value) => {
                    setSelectedSource(value);
                    setPage(1);
                }}
                dateRange={dateRange}
                onDateRangeChange={(value) => {
                    setDateRange(value);
                    setPage(1);
                }}
                agents={agentOptions}
                subAgents={subAgentOptions}
                operators={operatorOptions}
                entryTypes={entryTypeOptions}
                currencies={currencyOptions}
                statuses={statusOptions[activeTab]}
                sources={sourceOptions}
            />

            {hasActiveFilters && (
                <div className="-mt-4 flex justify-end">
                    <button
                        type="button"
                        onClick={clearFilters}
                        className="text-xs text-[#999999] transition-colors hover:text-[#d7ff00]"
                    >
                        Clear filters
                    </button>
                </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {financeSummary.map((item) => (
                    <SummaryCard key={item.title} item={item} />
                ))}
            </div>

            <section className="min-w-0 overflow-hidden rounded-xl border border-[#242424] bg-[#121212]">
                <LedgerTable
                    activeTab={activeTab}
                    ledgerEntries={paginatedLedger}
                    changeLogs={paginatedChangeLogs}
                    salesRecords={paginatedSales}
                />

                <LedgerPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={totalItems}
                    pageSize={pageSize}
                    onPageChange={setPage}
                    onPageSizeChange={(size) => {
                        setPageSize(size);
                        setPage(1);
                    }}
                />
            </section>
        </div>
    );
}