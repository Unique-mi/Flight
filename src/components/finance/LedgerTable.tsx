import type { FinanceTab, FinanceTableRow } from "@/types/finance";
import StatusBadge from "@/components/ui/StatusBadge";

interface LedgerTableProps {
    records: FinanceTableRow[];
    activeTab: FinanceTab;
}

type ColumnKey = keyof FinanceTableRow;

interface TableColumn {
    key: ColumnKey;
    label: string;
}

const creditLedgerColumns: TableColumn[] = [
    { key: "date", label: "DATE & TIME" },
    { key: "reference", label: "LEDGER REF" },
    { key: "agency", label: "AGENCY" },
    { key: "subAgent", label: "SUB-AGENT" },
    { key: "entryType", label: "ENTRY TYPE" },
    { key: "sourceRef", label: "SOURCE REF" },
    { key: "status", label: "STATUS" },
    { key: "currency", label: "CURRENCY" },
    { key: "amount", label: "CREDIT AMOUNT" },
];

const changeLogColumns: TableColumn[] = [
    { key: "date", label: "DATE & TIME" },
    { key: "reference", label: "CHANGE REF" },
    { key: "agency", label: "AGENCY" },
    { key: "subAgent", label: "CHANGED BY" },
    { key: "entryType", label: "CHANGE TYPE" },
    { key: "sourceRef", label: "REASON" },
    { key: "status", label: "STATUS" },
    { key: "currency", label: "CURRENCY" },
    { key: "amount", label: "CHANGE AMOUNT" },
];

const salesColumns: TableColumn[] = [
    { key: "date", label: "DATE & TIME" },
    { key: "reference", label: "PNR REF" },
    { key: "agency", label: "AGENCY" },
    { key: "subAgent", label: "SUB-AGENT" },
    { key: "entryType", label: "ROUTE" },
    { key: "sourceRef", label: "TICKET REF" },
    { key: "status", label: "STATUS" },
    { key: "currency", label: "CURRENCY" },
    { key: "amount", label: "SALES AMOUNT" },
];

export default function LedgerTable({
    records,
    activeTab,
}: LedgerTableProps) {
    const columns =
        activeTab === "credit-change-logs"
            ? changeLogColumns
            : activeTab === "sales-records"
                ? salesColumns
                : creditLedgerColumns;

    return (
        <div className="overflow-x-auto rounded-xl border border-[#242424] bg-[#111111]">

            <table className="w-full min-w-287.5 border-collapse text-left">

                <thead className="bg-[#171717]">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                className={`
                                    whitespace-nowrap px-3 py-3.5
                                    text-[10px] font-medium tracking-wide
                                    text-[#777]
                                    ${column.key === "amount"
                                        ? "text-right"
                                        : ""
                                    }
                                `}
                            >
                                {column.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {records.length > 0 ? (
                        records.map((record) => (
                            <tr
                                key={record.id}
                                className="
                                    border-t border-[#222]
                                    transition-colors duration-150
                                    hover:bg-[#303414]
                                "
                            >
                                {columns.map((column) => {
                                    const value = record[column.key];

                                    return (
                                        <td
                                            key={column.key}
                                            className={`
                                                whitespace-nowrap px-3 py-3.5
                                                text-[12px] text-[#e5e5e5]
                                                ${column.key === "amount"
                                                    ? "text-right font-medium"
                                                    : ""
                                                }
                                            `}
                                        >
                                            {column.key === "status" ? (
                                                <StatusBadge
                                                    status={record.status}
                                                />
                                            ) : (
                                                value
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="px-4 py-12 text-center text-sm text-[#777]"
                            >
                                No records found.
                            </td>
                        </tr>
                    )}
                </tbody>

            </table>
        </div>
    );
}
