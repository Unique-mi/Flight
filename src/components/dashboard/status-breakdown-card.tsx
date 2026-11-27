import { ChevronRight } from "lucide-react";

import type {
    StatusBreakdownData,
    StatusTone,
} from "@/types/dashboard";

interface StatusBreakdownCardProps {
    data: StatusBreakdownData;
}

const toneStyles: Record<StatusTone, string> = {
    warning:
        "border-[#8f5100] bg-[#30200b] text-[#ffcc28]",

    success:
        "border-[#08783d] bg-[#092819] text-[#4ce18a]",

    danger:
        "border-[#a31e1e] bg-[#2b1111] text-[#ff8585]",

    info:
        "border-[#1754ac] bg-[#101d35] text-[#87bcff]",

    muted:
        "border-[#414141] bg-[#202020] text-[#c1c1c1]",
};

export function StatusBreakdownCard({
    data,
}: StatusBreakdownCardProps) {
    return (
        <article className="min-w-0 min-h-63.75 rounded-xl border border-[#222] bg-[#151515] p-4">
            <h3 className="mb-2 text-[12px] text-[#aaa]">
                {data.title}
            </h3>

            <div className="space-y-1.5">
                {data.items.map((item) => (
                    <div
                        key={item.label}
                        className="flex min-h-6.5 items-center gap-2"
                    >
                        <span
                            className={`inline-flex max-w-full items-center truncate rounded-full border px-2 py-0.5 text-[11px] leading-3.75 ${toneStyles[item.tone]}`}
                            title={item.label}
                        >
                            {item.label}
                        </span>

                        <span className="ml-auto text-[12px] tabular-nums text-white">
                            {item.count}
                        </span>

                        <ChevronRight
                            size={15}
                            className="shrink-0 text-[#eee]"
                        />
                    </div>
                ))}
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-[#272727] pt-2">
                <span className="text-[11px] text-[#999]">
                    Total
                </span>

                <span className="text-[12px] tabular-nums text-[#999]">
                    {data.total}
                </span>
            </div>
        </article>
    );
}
