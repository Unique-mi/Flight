import type { FinanceSummaryItem } from "@/data/finance-records";

interface SummaryCardProps {
    item: FinanceSummaryItem;
}

export function SummaryCard({ item }: SummaryCardProps) {
    const Icon = item.icon;

    return (
        <article className="flex min-w-0 min-h-30.5 flex-col rounded-xl border border-[#242424] bg-[#151515] p-4 transition-colors duration-150 hover:border-[#353535]">

            <div className="flex min-w-0 items-center gap-2 text-sm text-[#a4a4a4]">
                <Icon
                    size={16}
                    strokeWidth={1.7}
                    className="shrink-0 text-[#999999]"
                    aria-hidden="true"
                />

                <span className="truncate">
                    {item.title}
                </span>
            </div>

            <p className="mt-3 text-[26px] font-semibold leading-tight tracking-[-0.6px] text-white tabular-nums sm:text-[28px]">
                {item.value}
            </p>

            <p className="mt-2 text-xs leading-relaxed text-[#777777]">
                {item.description}
            </p>
        </article>
    );
}
