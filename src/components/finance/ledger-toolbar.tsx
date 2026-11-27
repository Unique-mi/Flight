"use client";

import { Download, RefreshCw } from "lucide-react";

interface LedgerToolbarProps {
    onExport: () => void;
}

export function LedgerToolbar({ onExport }: LedgerToolbarProps) {
    return (
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
            <div>
                <h1 className="text-[24px] font-semibold leading-tight tracking-[-0.5px] text-white">
                    Finance Records & Reports
                </h1>

                <p className="mt-2 text-sm leading-5 text-[#929292]">
                    Agency credit ledgers, credit change logs and cross-channel sales.
                    View and export only.
                </p>
            </div>

            <div className="flex shrink-0 items-center gap-4">
                <div className="flex items-center gap-2 text-xs text-[#aaaaaa]">
                    <RefreshCw size={15} />
                    <span>Refreshed 13:10 · up to date</span>
                </div>

                <button
                    type="button"
                    onClick={onExport}
                    className="inline-flex h-9 items-center gap-2 rounded-md border border-[#383838] bg-transparent px-3 text-xs font-medium text-white transition-colors hover:border-[#d7ff00] hover:text-[#d7ff00]"
                >
                    <Download size={15} />
                    Export
                </button>
            </div>
        </div>
    );
}