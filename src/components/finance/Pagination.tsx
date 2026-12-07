import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
    currentPage: number;
    totalItems: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    onPageSizeChange: (size: number) => void;
}

export default function Pagination({
    currentPage,
    totalItems,
    pageSize,
    onPageChange,
    onPageSizeChange,
}: PaginationProps) {
    const totalPages = Math.max(
        1,
        Math.ceil(totalItems / pageSize)
    );

    const startItem =
        totalItems === 0
            ? 0
            : (currentPage - 1) * pageSize + 1;

    const endItem = Math.min(
        currentPage * pageSize,
        totalItems
    );

    return (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] px-1 py-4">

            <p className="text-xs text-[#999]">
                Showing {startItem}–{endItem} of {totalItems}
            </p>

            <div className="flex items-center gap-3">

                <label
                    htmlFor="page-size"
                    className="text-xs text-[#999]"
                >
                    Rows per page
                </label>

                <select
                    id="page-size"
                    value={pageSize}
                    onChange={(event) =>
                        onPageSizeChange(Number(event.target.value))
                    }
                    className="rounded border border-[#383838] bg-[#171717] px-2 py-1.5 text-xs text-white outline-none focus:border-[#d7ff00]"
                >
                    <option value={10}>10</option>
                    <option value={12}>12</option>
                </select>

                <button
                    type="button"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    aria-label="Previous page"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-[#383838] text-white hover:bg-[#252525] disabled:cursor-not-allowed disabled:opacity-30"
                >
                    <ChevronLeft size={16} />
                </button>

                <button
                    type="button"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    aria-label="Next page"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-[#383838] text-white hover:bg-[#252525] disabled:cursor-not-allowed disabled:opacity-30"
                >
                    <ChevronRight size={16} />
                </button>

            </div>
        </div>
    );
}
