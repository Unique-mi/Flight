
"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface LedgerPaginationProps {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (size: number) => void;
}

export function LedgerPagination({
    currentPage,
    totalPages,
    totalItems,
    pageSize,
    onPageChange,
}: LedgerPaginationProps) {
    const start =
        totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;

    const end = Math.min(currentPage * pageSize, totalItems);

    const buttonClass =
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#303030] bg-[#191919] text-[#aaaaaa] transition-colors duration-150 hover:border-[#d7ff00] hover:bg-[#292d12] hover:text-[#d7ff00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d7ff00]/50 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#303030] disabled:hover:bg-[#191919] disabled:hover:text-[#aaaaaa]";

    return (
        <div className="flex flex-col justify-between gap-4 border-t border-[#242424] px-5 py-4 sm:flex-row sm:items-center">

            <p className="text-sm text-[#858585]">
                Showing{" "}
                <span className="font-medium tabular-nums text-white">
                    {start}
                </span>
                {"–"}
                <span className="font-medium tabular-nums text-white">
                    {end}
                </span>
                {" of "}
                <span className="font-medium tabular-nums text-white">
                    {totalItems}
                </span>
            </p>

            <nav
                aria-label="Ledger pagination"
                className="flex items-center gap-2 self-start sm:self-auto"
            >
                <button
                    type="button"
                    aria-label="Go to previous page"
                    disabled={currentPage <= 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className={buttonClass}
                >
                    <ChevronLeft size={17} />
                </button>

                <span className="min-w-22.5 text-center text-sm text-[#aaaaaa]">
                    Page{" "}
                    <span className="font-semibold tabular-nums text-white">
                        {currentPage}
                    </span>
                    {" of "}
                    <span className="tabular-nums">{totalPages}</span>
                </span>

                <button
                    type="button"
                    aria-label="Go to next page"
                    disabled={currentPage >= totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    className={buttonClass}
                >
                    <ChevronRight size={17} />
                </button>
            </nav>
        </div>
    );
}
