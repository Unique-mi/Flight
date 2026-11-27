import { ChevronRight } from "lucide-react";

import type { ExceptionCardData } from "@/types/dashboard";

interface ExceptionCardProps {
    metric: ExceptionCardData;
}

export function ExceptionCard({ metric }: ExceptionCardProps) {
    const Icon = metric.icon;

    return (
        <article className="group flex min-w-0 min-h-30.5 flex-col rounded-xl border border-[#9f2424] bg-[#151515] p-4 transition-colors hover:border-[#e04444]">
            <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                    <Icon
                        size={16}
                        strokeWidth={1.8}
                        className="shrink-0 text-[#ff9999]"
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

            <p className="mt-3 text-[29px] font-medium leading-none tracking-tight text-[#ff9999]">
                {metric.value}
            </p>

            <p className="mt-3 text-[11px] leading-4 text-[#ff9999]">
                {metric.description}
            </p>
        </article>
    );
}
