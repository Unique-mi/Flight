"use client";

import { Search } from "lucide-react";

interface LedgerFiltersProps {
    search: string;
    onSearchChange: (value: string) => void;

    referenceType: string;
    onReferenceTypeChange: (value: string) => void;

    selectedAgent: string;
    onAgentChange: (value: string) => void;

    selectedSubAgent: string;
    onSubAgentChange: (value: string) => void;

    selectedOperator: string;
    onOperatorChange: (value: string) => void;

    selectedEntryType: string;
    onEntryTypeChange: (value: string) => void;

    selectedCurrency: string;
    onCurrencyChange: (value: string) => void;

    selectedStatus: string;
    onStatusChange: (value: string) => void;

    selectedSource: string;
    onSourceChange: (value: string) => void;

    dateRange: string;
    onDateRangeChange: (value: string) => void;

    agents: string[];
    subAgents: string[];
    operators: string[];
    entryTypes: string[];
    currencies: string[];
    statuses: string[];
    sources: string[];
}

const selectClass =
    "h-10 w-full min-w-0 rounded-md border border-[#343434] bg-[#191919] px-2 text-xs text-[#e0e0e0] outline-none transition-colors hover:border-[#555] focus:border-[#d7ff00]";

export function LedgerFilters({
    search,
    onSearchChange,
    referenceType,
    onReferenceTypeChange,
    selectedAgent,
    onAgentChange,
    selectedSubAgent,
    onSubAgentChange,
    selectedOperator,
    onOperatorChange,
    selectedEntryType,
    onEntryTypeChange,
    selectedCurrency,
    onCurrencyChange,
    selectedStatus,
    onStatusChange,
    selectedSource,
    onSourceChange,
    dateRange,
    onDateRangeChange,
    agents,
    subAgents,
    operators,
    entryTypes,
    currencies,
    statuses,
    sources,
}: LedgerFiltersProps) {
    return (
        <section className="space-y-3">
            <div className="flex flex-col gap-2 sm:flex-row">
                <select
                    value={referenceType}
                    onChange={(event) =>
                        onReferenceTypeChange(event.target.value)
                    }
                    aria-label="Search reference type"
                    className={`${selectClass} sm:w-27 sm:shrink-0`}
                >
                    <option value="reference">Reference</option>
                    <option value="source">Source</option>
                    <option value="all">All fields</option>
                </select>

                <div className="relative w-full sm:max-w-70">
                    <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#858585]"
                    />

                    <input
                        type="search"
                        value={search}
                        onChange={(event) => onSearchChange(event.target.value)}
                        placeholder="Payment, PNR, ticket or ledger ref"
                        aria-label="Search payment, PNR, ticket or ledger reference"
                        className="h-10 w-full rounded-md border border-[#343434] bg-[#191919] pl-9 pr-3 text-xs text-white outline-none placeholder:text-[#737373] focus:border-[#d7ff00]"
                    />
                </div>
            </div>

            <div className="-mx-1 overflow-x-auto px-1 pb-1">
                <div className="grid min-w-230 grid-cols-[1.5fr_1.6fr_0.85fr_0.85fr_1fr_0.8fr_0.8fr_0.75fr] gap-2">
                    <select
                        value={dateRange}
                        onChange={(event) => onDateRangeChange(event.target.value)}
                        aria-label="Posting date"
                        className={selectClass}
                    >
                        <option value="nov-16">Posting date: 1–16 Nov 2026</option>
                        <option value="all">All posting dates</option>
                        <option value="7">Last 7 days</option>
                        <option value="30">Last 30 days</option>
                    </select>

                    <select
                        value={selectedAgent}
                        onChange={(event) => onAgentChange(event.target.value)}
                        aria-label="Agency"
                        className={selectClass}
                    >
                        <option value="all">Agency: All</option>
                        {agents.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedSubAgent}
                        onChange={(event) => onSubAgentChange(event.target.value)}
                        aria-label="Sub-agent"
                        className={selectClass}
                    >
                        <option value="all">Sub-agent</option>
                        {subAgents.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedOperator}
                        onChange={(event) => onOperatorChange(event.target.value)}
                        aria-label="Operator"
                        className={selectClass}
                    >
                        <option value="all">Operator</option>
                        {operators.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedEntryType}
                        onChange={(event) => onEntryTypeChange(event.target.value)}
                        aria-label="Entry type"
                        className={selectClass}
                    >
                        <option value="all">Entry type</option>
                        {entryTypes.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedCurrency}
                        onChange={(event) => onCurrencyChange(event.target.value)}
                        aria-label="Currency"
                        className={selectClass}
                    >
                        <option value="all">Currency</option>
                        {currencies.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedStatus}
                        onChange={(event) => onStatusChange(event.target.value)}
                        aria-label="Status"
                        className={selectClass}
                    >
                        <option value="all">Status</option>
                        {statuses.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={selectedSource}
                        onChange={(event) => onSourceChange(event.target.value)}
                        aria-label="Source"
                        className={selectClass}
                    >
                        <option value="all">Source</option>
                        {sources.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </section>
    );
}