import type { DashboardStatus } from "@/types/dashboard";

interface StatusBreakdownCardProps {
    title?: string;
    items: DashboardStatus[];
}

export default function StatusBreakdownCard({
    title = "By status",
    items,
}: StatusBreakdownCardProps) {
    const total = items.reduce((sum, item) => sum + item.count, 0);

    return (
        <div className="min-h-63.75 rounded-xl border border-[#242424] bg-[#151515] p-4">

            <h3 className="mb-2 text-[13px] text-[#aaa]">
                {title}
            </h3>

            <div className="space-y-2">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex w-full items-center justify-between gap-2 px-0.5 py-0.5"
                    >
                        <span
                            className={`
                                max-w-[85%] truncate rounded-full border
                                px-2 py-0.5 text-[11px]
                                ${item.badgeClass}
                            `}
                        >
                            {item.label}
                        </span>

                        <span className="min-w-5 text-right text-xs text-white tabular-nums">
                            {item.count}
                        </span>
                    </div>
                ))}
            </div>

            <div className="mt-3 flex items-center justify-between border-t border-[#282828] pt-2">
                <span className="text-xs text-[#999]">
                    Total
                </span>

                <span className="text-xs text-[#999] tabular-nums">
                    {total}
                </span>
            </div>
        </div>
    );
}