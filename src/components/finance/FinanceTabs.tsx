import type { FinanceTab } from "@/types/finance";

interface FinanceTabsProps {
    activeTab: FinanceTab;
    onTabChange: (tab: FinanceTab) => void;
}

const tabs: { id: FinanceTab; label: string }[] = [
    {
        id: "credit-ledger",
        label: "Credit Ledger",
    },
    {
        id: "credit-change-logs",
        label: "Credit Change Logs",
    },
    {
        id: "sales-records",
        label: "Sales Records",
    },
];

export default function FinanceTabs({
    activeTab,
    onTabChange,
}: FinanceTabsProps) {
    return (
        <div className="flex gap-2 overflow-x-auto border-b border-[#242424]">
            {tabs.map((tab) => {
                const isActive = activeTab === tab.id;

                return (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => onTabChange(tab.id)}
                        className={`
                            whitespace-nowrap border-b-2 px-3 py-3
                            text-[13px] transition-colors
                            ${isActive
                                ? "border-[#d7ff00] text-white"
                                : "border-transparent text-[#999] hover:text-white"
                            }
                        `}
                    >
                        {tab.label}
                    </button>
                );
            })}
        </div>
    );
}
