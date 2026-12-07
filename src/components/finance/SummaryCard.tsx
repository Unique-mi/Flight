import { ChevronRight } from "lucide-react";
import type { FinanceSummaryItem } from "@/types/finance";

interface SummaryCardProps {
    item: FinanceSummaryItem;
}

export default function SummaryCard({
    item,
}: SummaryCardProps) {
    const Icon = item.icon;

    return (
        <article className="min-w-0 rounded-xl border border-[#242424] bg-[#151515] p-4 transition-colors hover:border-[#414141]">

            <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                    <Icon
                        size={16}
                        className="shrink-0 text-[#999]"
                    />

                    <span className="truncate text-[13px] text-[#aaa]">
                        {item.title}
                    </span>
                </div>

                <ChevronRight
                    size={15}
                    className="shrink-0 text-[#656565]"
                />
            </div>

            <h3 className="mt-3 break-word text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
                {item.value}
            </h3>

            <p className="mt-2 text-xs text-[#777]">
                {item.description}
            </p>
        </article>
    );
}
