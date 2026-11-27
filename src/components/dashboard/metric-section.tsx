import type { ReactNode } from "react";

interface MetricSectionProps {
    title: string;
    children: ReactNode;
    action?: ReactNode;
    className?: string;
    titleClassName?: string;
}

export function MetricSection({
    title,
    children,
    action,
    className = "",
    titleClassName = "",
}: MetricSectionProps) {
    return (
        <section className={className}>
            <div className="mb-3 flex min-h-8 items-center justify-between gap-3">
                <h2
                    className={`text-[10px] font-medium uppercase tracking-wide text-[#858585] ${titleClassName}`}
                >
                    {title}
                </h2>

                {action}
            </div>

            {children}
        </section>
    );
}
