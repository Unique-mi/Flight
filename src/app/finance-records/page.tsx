"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { RefreshCw, Download } from "lucide-react";
import FinanceTabs from "@/components/finance/FinanceTabs";
import FinanceFilters from "@/components/finance/FinanceFilters";
import SummaryCard from "@/components/finance/SummaryCard";
import LedgerTable from "@/components/finance/LedgerTable";
import Pagination from "@/components/finance/Pagination";
import type { FinanceTab, FinanceFiltersState } from "@/types/finance";

import {
    creditLedgerEntries,
    creditChangeLogs,
    salesRecords,
    financeSummary,
} from "@/data/finance-data";

function getCurrentTime() {
    return new Date().toLocaleTimeString("en-ET", {
        hour: "2-digit",
        minute: "2-digit",
    });
}

function matchesDateRange(
    date: string,
    selectedRange: string
) {
    if (selectedRange === "All dates") {
        return true;
    }

    const match = date.match(/^(\d{1,2})\s+([A-Za-z]{3})/);

    if (!match) {
        return false;
    }

    const day = Number(match[1]);
    const month = match[2];

    return month === "Nov" && day >= 1 && day <= 16;
}

export default function FinanceRecordsPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const selectedTab = searchParams.get("tab");

    const activeTab: FinanceTab =
        selectedTab === "credit-change-logs" ||
            selectedTab === "sales-records"
            ? selectedTab
            : "credit-ledger";

    const [filters, setFilters] = useState<FinanceFiltersState>({
        dateRange: "1–16 Nov 2026",
        referenceType: "reference",
        search: "",
        agency: "",
        subAgent: "",
        operator: "",
        entryType: "",
        currency: "",
        status: "",
        source: "",
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);

    const [isRefreshing, setIsRefreshing] = useState(false);
    const [refreshedAt, setRefreshedAt] = useState("--:--");

    const allRecords =
        activeTab === "credit-change-logs"
            ? creditChangeLogs
            : activeTab === "sales-records"
                ? salesRecords
                : creditLedgerEntries;

    const handleFilterChange = (
        key: keyof FinanceFiltersState,
        value: string
    ) => {
        setFilters((previous) => ({
            ...previous,
            [key]: value,
        }));

        setCurrentPage(1);
    };

    const handleTabChange = (tab: FinanceTab) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set("tab", tab);

        router.replace(
            `/finance-records?${params.toString()}`,
            { scroll: false }
        );

        setCurrentPage(1);
    };

    const handleResetFilters = () => {
        setFilters({
            dateRange: "1–16 Nov 2026",
            referenceType: "reference",
            search: "",
            agency: "",
            subAgent: "",
            operator: "",
            entryType: "",
            currency: "",
            status: "",
            source: "",
        });

        setCurrentPage(1);
    };

    const filteredRecords = useMemo(() => {
        return allRecords.filter((record) => {
            const searchValue = filters.search
                .trim()
                .toLowerCase();

            const selectedSearchValue =
                record[filters.referenceType].toLowerCase();

            const matchesSearch =
                searchValue === "" ||
                selectedSearchValue.includes(searchValue);

            const matchesDate =
                matchesDateRange(
                    record.date,
                    filters.dateRange
                );

            const matchesAgency =
                filters.agency === "" ||
                record.agency === filters.agency;

            const matchesSubAgent =
                filters.subAgent === "" ||
                record.subAgent === filters.subAgent;

            const matchesOperator =
                filters.operator === "" ||
                record.operator === filters.operator;

            const matchesEntryType =
                filters.entryType === "" ||
                record.entryType === filters.entryType;

            const matchesCurrency =
                filters.currency === "" ||
                record.currency === filters.currency;

            const matchesStatus =
                filters.status === "" ||
                record.status === filters.status;

            const matchesSource =
                filters.source === "" ||
                record.sourceRef.includes(filters.source);

            return (
                matchesSearch &&
                matchesDate &&
                matchesAgency &&
                matchesSubAgent &&
                matchesOperator &&
                matchesEntryType &&
                matchesCurrency &&
                matchesStatus &&
                matchesSource
            );
        });
    }, [allRecords, filters]);

    const totalPages = Math.max(
        1,
        Math.ceil(filteredRecords.length / pageSize)
    );

    const safePage = Math.min(currentPage, totalPages);

    const paginatedRecords = filteredRecords.slice(
        (safePage - 1) * pageSize,
        safePage * pageSize
    );

    const handlePageSizeChange = (size: number) => {
        setPageSize(size);
        setCurrentPage(1);
    };

    const handleRefresh = () => {
        if (isRefreshing) return;

        setIsRefreshing(true);

        window.setTimeout(() => {
            setRefreshedAt(getCurrentTime());
            setIsRefreshing(false);
        }, 700);
    };

    const handleExport = () => {
        const headers = [
            "Date & Time",
            "Reference",
            "Agency",
            "Sub-agent",
            "Operator",
            "Entry Type",
            "Source Reference",
            "Status",
            "Currency",
            "Amount",
        ];

        const csvRows = filteredRecords.map((record) => [
            record.date,
            record.reference,
            record.agency,
            record.subAgent,
            record.operator,
            record.entryType,
            record.sourceRef,
            record.status,
            record.currency,
            record.amount,
        ]);

        const csvContent = [
            headers,
            ...csvRows,
        ]
            .map((row) =>
                row
                    .map((value) => {
                        const escaped = String(value).replace(
                            /"/g,
                            '""'
                        );

                        return `"${escaped}"`;
                    })
                    .join(",")
            )
            .join("\n");

        const blob = new Blob(
            ["\uFEFF", csvContent],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = `${activeTab}.csv`;

        document.body.appendChild(link);
        link.click();
        link.remove();

        window.setTimeout(() => {
            URL.revokeObjectURL(url);
        }, 1000);
    };

    return (
        <section className="space-y-5">

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-white">
                        Finance Records & Reports
                    </h1>

                    <p className="mt-1 text-sm text-[#999]">
                        Agency credit ledgers, credit change logs and
                        cross-channel sales. View and export only.
                    </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">

                    <button
                        type="button"
                        disabled={isRefreshing}
                        onClick={handleRefresh}
                        className="flex items-center gap-2 text-xs text-white transition-colors hover:text-[#d7ff00] disabled:opacity-50"
                    >
                        <RefreshCw
                            size={15}
                            className={
                                isRefreshing ? "animate-spin" : ""
                            }
                        />

                        <span>
                            {isRefreshing
                                ? "Refreshing..."
                                : `Refreshed ${refreshedAt} `}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={handleExport}
                        className="flex h-9 items-center gap-2 rounded-lg border border-[#383838] px-3 text-xs text-white transition-colors hover:bg-[#222]"
                    >
                        <Download size={15} />
                        Export
                    </button>
                </div>
            </div>

            <FinanceTabs
                activeTab={activeTab}
                onTabChange={handleTabChange}
            />

            <FinanceFilters
                filters={filters}
                onChange={handleFilterChange}
                onReset={handleResetFilters}
            />

            {activeTab === "credit-ledger" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {financeSummary.map((item) => (
                        <SummaryCard
                            key={item.id}
                            item={item}
                        />
                    ))}
                </div>
            )}

            <div className="space-y-2">

                <LedgerTable
                    records={paginatedRecords}
                    activeTab={activeTab}
                />

                <Pagination
                    currentPage={safePage}
                    totalItems={filteredRecords.length}
                    pageSize={pageSize}
                    onPageChange={setCurrentPage}
                    onPageSizeChange={handlePageSizeChange}
                />

            </div>

        </section>
    );
}
