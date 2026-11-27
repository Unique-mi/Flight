"use client";

import { financeTabs } from "@/data/finance-records";
import type { FinanceTab } from "@/types/finance";

interface FinanceTabsProps {
    activeTab: FinanceTab;
    onTabChange: (tab: FinanceTab) => void;
}

export function FinanceTabs({
    activeTab,
    onTabChange,
}: FinanceTabsProps) {
    return (
        <div
            className="flex gap-7 overflow-x-auto border-b border-[#292929]"
            role="tablist"
            aria-label="Finance record categories"
        >
            {financeTabs.map((tab) => {
                const isActive = activeTab === tab.id;

                return (
                    <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => onTabChange(tab.id)}
                        className={`relative shrink-0 pb-4 text-sm font-medium transition-colors ${isActive
                            ? "text-[#d7ff00]"
                            : "text-[#858585] hover:text-white"
                            }`}
                    >
                        {tab.label}

                        {isActive && (
                            <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-[#d7ff00]" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}