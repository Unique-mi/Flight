"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { PanelLeft, ChevronRight, ShieldCheck, Landmark } from "lucide-react";
import LiveUpdate from "@/components/ui/LiveUpdate";

interface TopbarProps {
    isCollapsed: boolean;
    onCollapseClick: () => void;
    onMenuClick: () => void;
}

export default function Topbar({
    isCollapsed,
    onCollapseClick,
    onMenuClick,
}: TopbarProps) {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const isFinance = pathname.startsWith("/finance-records");
    const selectedTab = searchParams.get("tab");

    const breadcrumbMap: Record<string, string> = {
        "credit-ledger": "Credit Ledger",
        "credit-change-logs": "Credit Change Logs",
        "sales-records": "Sales Records",
    };

    const breadcrumb = breadcrumbMap[selectedTab ?? "credit-ledger"]
        ?? "Credit Ledger";

    const role = isFinance ? "Finance Admin" : "Full Admin";
    const initials = isFinance ? "HB" : "MA";

    return (
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#242424] bg-[#0b0b0b] px-4 sm:px-6">

            <div className="flex min-w-0 items-center gap-3">

                <button
                    type="button"
                    onClick={onMenuClick}
                    aria-label="Open navigation"
                    className="text-[#ccc] transition-colors hover:text-white lg:hidden"
                >
                    <PanelLeft size={17} />
                </button>

                <button
                    type="button"
                    onClick={onCollapseClick}
                    aria-label={
                        isCollapsed
                            ? "Expand sidebar"
                            : "Collapse sidebar"
                    }
                    aria-expanded={!isCollapsed}
                    title={
                        isCollapsed
                            ? "Expand sidebar"
                            : "Collapse sidebar"
                    }
                    className="hidden h-8 w-8 items-center justify-center rounded-md text-[#ccc] transition-colors hover:bg-[#202020] hover:text-white lg:flex"
                >
                    <PanelLeft
                        size={17}
                        className={`transition-transform duration-200 ${isCollapsed ? "rotate-180" : ""
                            }`}
                    />
                </button>

                <div className="flex items-center gap-2 text-xs">
                    <span className="text-[#777]">
                        {isFinance ? "Finance" : "Operations"}
                    </span>

                    <ChevronRight
                        size={13}
                        className="text-[#555]"
                    />

                    <span className="truncate text-white">
                        {isFinance ? breadcrumb : "Dashboard"}
                    </span>
                </div>
            </div>

            <div className="ml-3 flex shrink-0 items-center gap-3">

                {!isFinance && (
                    <div className="hidden sm:block">
                        <LiveUpdate />
                    </div>
                )}

                <div className="hidden items-center gap-1.5 rounded bg-[#202020] px-2.5 py-1 text-xs text-white sm:flex">
                    {isFinance ? (
                        <Landmark
                            size={13}
                            className="text-[#d7ff00]"
                        />
                    ) : (
                        <ShieldCheck
                            size={13}
                            className="text-[#d7ff00]"
                        />
                    )}

                    {role}
                </div>

                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#393939] text-[10px] text-white">
                    {initials}
                </div>
            </div>
        </header>
    );
}
