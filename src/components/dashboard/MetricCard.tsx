import { ChevronRight } from "lucide-react";
import type { DashboardMetric } from "@/types/dashboard";

interface MetricCardProps {
    item: DashboardMetric;
    onClick?: () => void;
}

export default function MetricCard({
    item,
    onClick,
}: MetricCardProps) {
    const Icon = item.icon;

    const isDanger = item.type === "danger";
    const isLarge = item.size === "large";

    return (
        <button
            type="button"
            onClick={onClick}
            aria-label={`View details for ${item.title}`}
            className={`
                flex w-full flex-col rounded-xl border p-4 text-left
                transition-colors duration-200
                focus-visible:outline-none focus-visible:ring-2
                focus-visible:ring-[#d7ff00]
                ${isLarge ? "min-h-63.75" : "min-h-30.5"}
                ${isDanger
                    ? "border-[#9d2424] bg-[#151515] hover:bg-[#211616]"
                    : "border-[#242424] bg-[#151515] hover:border-[#414141] hover:bg-[#191919]"
                }
            `}
        >
            <div className="flex w-full items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                    <Icon
                        size={16}
                        className={
                            isDanger ? "text-[#ff9999]" : "text-[#a5a5a5]"
                        }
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

            <div
                className={`
                    mt-3 font-semibold tracking-tight
                    ${isDanger
                        ? "text-[29px] text-[#ff9999]"
                        : "text-[29px] text-white"
                    }
                `}
            >
                {item.value}
            </div>

            <p
                className={`
                    mt-2 text-xs leading-5
                    ${isDanger ? "text-[#ff9999]" : "text-[#777]"}
                `}
            >
                {item.description}
            </p>
        </button>
    );
}
