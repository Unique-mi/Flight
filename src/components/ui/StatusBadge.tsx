import type { FinanceStatus } from "@/types/finance";

interface StatusBadgeProps {
    status: FinanceStatus;
}

const statusStyles: Record<FinanceStatus, string> = {
    Posted: "bg-lime-950 text-green-400",
    Reserved: "bg-slate-900 text-blue-300",
    "Under reconciliation": "bg-yellow-950 text-yellow-400",
    Pending: "bg-yellow-950 text-yellow-400",
    Approved: "bg-green-950 text-green-400",
    Rejected: "bg-red-950 text-red-300",
    Ticketed: "bg-lime-950 text-green-400",
    Cancelled: "bg-red-950 text-red-300",
}

export default function StatusBadge({
    status,
}: StatusBadgeProps) {
    return (
        <span
            className={`inline-flex whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-medium
                ${statusStyles[status]}
            `}
        >
            {status}
        </span>
    );
}
