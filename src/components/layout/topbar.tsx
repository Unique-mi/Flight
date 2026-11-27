"use client";

import {
    PanelLeft,
    ChevronRight,
    ShieldCheck,
    Landmark,
} from "lucide-react";
import { usePathname } from "next/navigation";

interface TopbarProps {
    onMenuClick: () => void;
}

export function Topbar({ onMenuClick }: TopbarProps) {
    const pathname = usePathname();

    const isFinance = pathname.startsWith("/finance-records");

    return (
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between border-b border-[#202020] bg-[#0b0b0b] px-4 md:px-8">
            {/* Left Section */}
            <div className="flex min-w-0 items-center gap-5">
                <button
                    onClick={onMenuClick}
                    aria-label="Toggle sidebar"
                    className="flex shrink-0 items-center justify-center rounded-md p-1 text-[#c9c9c9] transition hover:bg-[#222] hover:text-white"
                >
                    <PanelLeft size={17} />
                </button>

                <div className="flex min-w-0 items-center gap-2 text-[13px]">
                    <span className="hidden text-[#777] sm:inline">
                        {isFinance ? "Finance" : "Operations"}
                    </span>

                    <ChevronRight
                        size={14}
                        className="hidden text-[#555] sm:block"
                    />

                    <span className="truncate text-white">
                        {isFinance ? "Credit Ledger" : "Dashboard"}
                    </span>
                </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 md:gap-3">
                {!isFinance && (
                    <span className="hidden rounded-full bg-[#171717] px-3 py-1.5 text-[11px] text-[#999] sm:block">
                        Live · updated 1s ago
                    </span>
                )}

                <span className="flex items-center gap-1.5 rounded bg-[#1b1b1b] px-2 py-1 text-[11px] text-white">
                    {isFinance ? (
                        <Landmark size={12} className="text-[#d7ff00]" />
                    ) : (
                        <ShieldCheck size={12} className="text-[#d7ff00]" />
                    )}

                    <span className="hidden sm:inline">
                        {isFinance ? "Finance Admin" : "Full Admin"}
                    </span>
                </span>

                <span className="flex size-6 items-center justify-center rounded-full bg-[#414141] text-[10px] text-white">
                    MA
                </span>
            </div>
        </header>
    );
}
