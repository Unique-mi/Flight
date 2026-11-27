import { ChevronRight } from "lucide-react";

import type { MetricCardData } from "@/types/dashboard";

interface MetricCardProps {
    metric: MetricCardData;
    tall?: boolean;
}

export function MetricCard({
    metric,
    tall = false,
}: MetricCardProps) {
    const Icon = metric.icon;

    return (
        <article
            className={`group flex min-w-0 flex-col rounded-xl border border-[#222] bg-[#151515] p-4 transition-colors hover:border-[#383838] ${tall ? "min-h-63.75" : "min-h-30.5"
                }`}
        >
            <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                    <Icon
                        size={16}
                        strokeWidth={1.7}
                        className="shrink-0 text-[#a4a4a4]"
                    />

                    <span className="truncate text-[12px] text-[#aaa]">
                        {metric.title}
                    </span>
                </div>

                <ChevronRight
                    size={15}
                    className="shrink-0 text-[#555] transition-transform group-hover:translate-x-0.5"
                />
            </div>

            <div className="mt-3">
                <p className="whitespace-nowrap text-[25px] font-semibold leading-none tracking-tight text-[#f5f5f5]">
                    {metric.value}
                </p>
            </div>

            <p className="mt-3 text-[11px] leading-4 text-[#777]">
                {metric.description}
            </p>
        </article>
    );
}
