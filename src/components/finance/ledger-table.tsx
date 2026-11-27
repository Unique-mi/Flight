import type {
    CreditChangeLog,
    CreditLedgerEntry,
    FinanceStatus,
    FinanceTab,
    SalesRecord,
} from "@/types/finance";

interface LedgerTableProps {
    activeTab: FinanceTab;
    ledgerEntries: CreditLedgerEntry[];
    changeLogs: CreditChangeLog[];
    salesRecords: SalesRecord[];
}

function formatCurrency(amount: number) {
    return `ETB ${amount.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

function formatDate(date: string) {
    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    }).format(new Date(date));
}

function StatusBadge({ status }: { status: FinanceStatus }) {
    const styles: Record<FinanceStatus, string> = {
        Completed: "bg-emerald-500/10 text-emerald-400",
        Approved: "bg-emerald-500/10 text-emerald-400",
        Ticketed: "bg-emerald-500/10 text-emerald-400",
        Pending: "bg-yellow-500/10 text-yellow-400",
        Failed: "bg-red-500/10 text-red-400",
        Rejected: "bg-red-500/10 text-red-400",
        Cancelled: "bg-red-500/10 text-red-400",
        Posted: "bg-[#24370d] text-[#4ade80]",
        Reserved: "bg-[#10264b] text-[#93c5fd]",
        "Under reconciliation": "bg-[#30290b] text-[#facc15]",
    };

    return (
        <span
            className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
        >
            {status}
        </span>
    );
}

const headerClass =
    "whitespace-nowrap px-4 py-4 text-left text-xs font-medium uppercase tracking-wider text-[#858585]";

const cellClass =
    "whitespace-nowrap px-4 py-4 text-sm text-[#cccccc]";

const rowClass =
    "transition-colors duration-150 hover:bg-[#292d12]";

function EmptyTableRow({ colSpan }: { colSpan: number }) {
    return (
        <tr>
            <td
                colSpan={colSpan}
                className="px-4 py-12 text-center text-sm text-[#777777]"
            >
                No records found matching your filters.
            </td>
        </tr>
    );
}

export function LedgerTable({
    activeTab,
    ledgerEntries,
    changeLogs,
    salesRecords,
}: LedgerTableProps) {
    return (
        <div className="w-full max-w-full overflow-x-auto overscroll-x-contain">
            <table className="w-full min-w-262.5 border-collapse text-left">
                {activeTab === "credit-ledger" && (
                    <>
                        <thead className="border-y border-[#242424] bg-[#171717]">
                            <tr>
                                <th className={headerClass}>Date & Time</th>
                                <th className={headerClass}>Ledger Ref</th>
                                <th className={headerClass}>Agency</th>
                                <th className={headerClass}>Sub-agent</th>
                                <th className={headerClass}>Entry Type</th>
                                <th className={headerClass}>Source Ref</th>
                                <th className={headerClass}>Status</th>
                                <th className={headerClass}>Currency</th>
                                <th className={headerClass}>Credit Amount</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#252525]">
                            {ledgerEntries.length === 0 ? (
                                <EmptyTableRow colSpan={9} />
                            ) : (
                                ledgerEntries.map((entry) => (
                                    <tr key={entry.id} className={rowClass}>
                                        <td className={cellClass}>
                                            {formatDate(entry.date)}
                                        </td>

                                        <td className="px-4 py-3 text-sm font-medium text-white">
                                            {entry.reference}
                                        </td>

                                        <td className={`${cellClass} text-white`}>
                                            {entry.agent}
                                        </td>

                                        <td className={cellClass}>
                                            {entry.subAgent || "—"}
                                        </td>

                                        <td className={cellClass}>
                                            {entry.description}
                                        </td>

                                        <td className={cellClass}>
                                            {entry.sourceRef || "—"}
                                        </td>

                                        <td className={cellClass}>
                                            <StatusBadge status={entry.status} />
                                        </td>

                                        <td className={cellClass}>
                                            {entry.currency || "ETB"}
                                        </td>

                                        <td className="whitespace-nowrap px-4 py-3 text-right text-sm font-medium text-white">
                                            {entry.credit > 0
                                                ? entry.credit.toLocaleString("en-US", {
                                                    minimumFractionDigits: 2,
                                                    maximumFractionDigits: 2,
                                                })
                                                : "—"}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </>
                )}

                {activeTab === "credit-change-logs" && (
                    <>
                        <thead className="border-y border-[#292929] bg-[#191919]">
                            <tr>
                                <th className={headerClass}>Date</th>
                                <th className={headerClass}>Agent</th>
                                <th className={headerClass}>Change Type</th>
                                <th className={headerClass}>Previous Balance</th>
                                <th className={headerClass}>New Balance</th>
                                <th className={headerClass}>Changed By</th>
                                <th className={headerClass}>Reason</th>
                                <th className={headerClass}>Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#292929]">
                            {changeLogs.length === 0 ? (
                                <EmptyTableRow colSpan={8} />
                            ) : (
                                changeLogs.map((entry) => (
                                    <tr
                                        key={entry.id}
                                        className={rowClass}                                    >
                                        <td className={cellClass}>
                                            {formatDate(entry.date)}
                                        </td>

                                        <td className={`${cellClass} text-white`}>
                                            {entry.agent}
                                        </td>

                                        <td className={cellClass}>
                                            {entry.changeType}
                                        </td>

                                        <td className={cellClass}>
                                            {formatCurrency(entry.previousBalance)}
                                        </td>

                                        <td className="px-4 py-4 text-sm font-semibold text-white">
                                            {formatCurrency(entry.newBalance)}
                                        </td>

                                        <td className={cellClass}>
                                            {entry.changedBy}
                                        </td>

                                        <td className={cellClass}>
                                            {entry.reason}
                                        </td>

                                        <td className={cellClass}>
                                            <StatusBadge status={entry.status} />
                                        </td>

                                    </tr>
                                ))
                            )}
                        </tbody>
                    </>
                )}

                {activeTab === "sales-records" && (
                    <>
                        <thead className="border-y border-[#292929] bg-[#191919]">
                            <tr>
                                <th className={headerClass}>Date</th>
                                <th className={headerClass}>Booking Reference</th>
                                <th className={headerClass}>Agent</th>
                                <th className={headerClass}>Passenger</th>
                                <th className={headerClass}>Route</th>
                                <th className={headerClass}>Ticket Amount</th>
                                <th className={headerClass}>Commission</th>
                                <th className={headerClass}>Status</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-[#292929]">
                            {salesRecords.length === 0 ? (
                                <EmptyTableRow colSpan={8} />
                            ) : (
                                salesRecords.map((entry) => (
                                    <tr
                                        key={entry.id}
                                        className="transition-colors hover:bg-[#1b1b1b]"
                                    >
                                        <td className={cellClass}>
                                            {formatDate(entry.date)}
                                        </td>

                                        <td className="px-4 py-4 text-sm font-medium text-[#d7ff00]">
                                            {entry.bookingReference}
                                        </td>

                                        <td className={`${cellClass} text-white`}>
                                            {entry.agent}
                                        </td>

                                        <td className={cellClass}>
                                            {entry.passenger}
                                        </td>

                                        <td className="px-4 py-4 text-sm font-medium text-white">
                                            {entry.route}
                                        </td>

                                        <td className={cellClass}>
                                            {formatCurrency(entry.ticketAmount)}
                                        </td>

                                        <td className="px-4 py-4 text-sm text-emerald-400">
                                            {formatCurrency(entry.commission)}
                                        </td>

                                        <td className={cellClass}>
                                            <StatusBadge status={entry.status} />
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </>
                )}
            </table>
        </div>
    );
}