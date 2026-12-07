import { Search, ChevronDown, X } from "lucide-react";
import type { FinanceFiltersState } from "@/types/finance";

interface FinanceFiltersProps {
    filters: FinanceFiltersState;
    onChange: (
        key: keyof FinanceFiltersState,
        value: string
    ) => void;
    onReset: () => void;
}

const selectStyle =
    "h-10 appearance-none rounded-md border border-[#383838] bg-[#181818] px-3 pr-8 text-xs text-white outline-none transition-colors hover:border-[#555] focus:border-[#d7ff00]";

function FilterSelect({
    value,
    onChange,
    options,
    placeholder,
}: {
    value: string;
    onChange: (value: string) => void;
    options: string[];
    placeholder: string;
}) {
    return (
        <div className="relative shrink-0">
            <select
                value={value}
                onChange={(event) => onChange(event.target.value)}
                className={selectStyle}
                aria-label={placeholder}
            >
                <option value="">{placeholder}</option>

                {options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>

            <ChevronDown
                size={13}
                className="pointer-events-none absolute right-2.5 top-3.5 text-[#888]"
            />
        </div>
    );
}

export default function FinanceFilters({
    filters,
    onChange,
    onReset,
}: FinanceFiltersProps) {
    const hasFilters =
        filters.agency !== "" ||
        filters.subAgent !== "" ||
        filters.operator !== "" ||
        filters.entryType !== "" ||
        filters.currency !== "" ||
        filters.status !== "" ||
        filters.source !== "" ||
        filters.dateRange !== "1–16 Nov 2026";

    return (
        <div className="space-y-3">

            <div className="flex flex-wrap items-center">

                <div className="relative shrink-0">
                    <select
                        value={filters.referenceType}
                        onChange={(event) =>
                            onChange(
                                "referenceType",
                                event.target.value
                            )
                        }
                        className={`${selectStyle} w-30`}
                    >
                        <option value="reference">Reference</option>
                        <option value="agency">Agency</option>
                        <option value="sourceRef">Source Ref</option>
                    </select>

                    <ChevronDown
                        size={13}
                        className="pointer-events-none absolute right-2.5 top-3.5 text-[#888]"
                    />
                </div>

                <div className="relative min-w-55 flex-1 sm:max-w-105">
                    <Search
                        size={16}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#888]"
                    />

                    <input
                        type="text"
                        value={filters.search}
                        onChange={(event) =>
                            onChange("search", event.target.value)
                        }
                        placeholder="Payment, PNR, ticket or ledger ref"
                        className="h-10 w-80 rounded-md border border-[#383838] bg-[#111111] pl-10 pr-9 text-xs text-white outline-none placeholder:text-[#707070] focus:border-[#d7ff00]"
                    />

                    {filters.search && (
                        <button
                            type="button"
                            onClick={() => onChange("search", "")}
                            aria-label="Clear search"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888] hover:text-white"
                        >
                            <X size={14} />
                        </button>
                    )}
                </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">

                <FilterSelect
                    value={filters.dateRange}
                    onChange={(value) =>
                        onChange("dateRange", value)
                    }
                    placeholder="Posting date: 1–16 Nov 2026"
                    options={[
                        "All dates"
                    ]}
                />

                <FilterSelect
                    value={filters.agency}
                    onChange={(value) =>
                        onChange("agency", value)
                    }
                    placeholder="All agencies"
                    options={[
                        "Selam Travel & Tours",
                        "Abay Air Services",
                    ]}
                />

                <FilterSelect
                    value={filters.subAgent}
                    onChange={(value) =>
                        onChange("subAgent", value)
                    }
                    placeholder="Sub-agent"
                    options={[
                        "Bole Branch Desk",
                        "Piassa Travel Point",
                        "Airport Branch",
                    ]}
                />

                <FilterSelect
                    value={filters.operator}
                    onChange={(value) =>
                        onChange("operator", value)
                    }
                    placeholder="Operator"
                    options={[
                        "Finance Admin",
                        "Ticketing Admin",
                        "Full Admin",
                        "Admin",
                    ]}
                />

                <FilterSelect
                    value={filters.entryType}
                    onChange={(value) =>
                        onChange("entryType", value)
                    }
                    placeholder="Entry type"
                    options={[
                        "Admin Manual Credit",
                        "Manual Credit",
                        "Manual credit request",
                        "Reservation",
                        "Ticket Deduction",
                        "Top-Up",
                        "Exchange Deduction",
                        "Credit Increase",
                        "Credit Decrease",
                        "Credit Adjustment",
                        "Addis Ababa - Dubai",
                        "Addis Ababa - Nairobi",
                        "Addis Ababa - Istanbul",
                        "Addis Ababa - London",
                    ]}
                />

                <FilterSelect
                    value={filters.currency}
                    onChange={(value) =>
                        onChange("currency", value)
                    }
                    placeholder="Currency"
                    options={["ETB", "USD"]}
                />

                <FilterSelect
                    value={filters.status}
                    onChange={(value) =>
                        onChange("status", value)
                    }
                    placeholder="Status"
                    options={[
                        "Posted",
                        "Reserved",
                        "Under reconciliation",
                        "Pending",
                        "Approved",
                        "Rejected",
                        "Ticketed",
                        "Cancelled",
                    ]}
                />

                <FilterSelect
                    value={filters.source}
                    onChange={(value) =>
                        onChange("source", value)
                    }
                    placeholder="Source"
                    options={[
                        "MC-0034",
                        "MC-0035",
                        "PNR",
                        "EX-1410",
                        "SP-7715203",
                    ]}
                />

                {hasFilters && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="flex h-9 shrink-0 items-center gap-1 px-2 text-xs text-[#aaa] hover:text-white"
                    >
                        <X size={13} />
                        Clear
                    </button>
                )}
            </div>
        </div>
    );
}
