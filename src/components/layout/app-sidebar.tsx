"use client";

import Link from "next/link";
import {
    Plane,
    LayoutDashboard,
    Landmark,
    ChevronsUpDown,
    X,
} from "lucide-react";

import { cn } from "@/lib/utils";

interface AppSidebarProps {
    pathname: string;
    open: boolean;
    onClose: () => void;
}

const navigationGroups = [
    {
        label: "OPERATIONS",
        items: [
            {
                label: "Dashboard",
                href: "/dashboard",
                icon: LayoutDashboard,
            },
        ],
    },
    {
        label: "FINANCE",
        items: [
            {
                label: "Finance Records",
                href: "/finance-records",
                icon: Landmark,
            },
        ],
    },
];

export function AppSidebar({
    pathname,
    open,
    onClose,
}: AppSidebarProps) {
    const isFinance = pathname.startsWith("/finance-records");

    const user = isFinance
        ? {
            initials: "HB",
            name: "Hanna Bekele",
            role: "Finance Admin",
        }
        : {
            initials: "MA",
            name: "Meron Alemu",
            role: "Full Admin",
        };

    return (
        <aside
            className={cn(
                "fixed inset-y-0 left-0 z-50 flex h-screen w-60",
                "flex-col border-r border-[#242424] bg-[#141414]",
                "transition-transform duration-200",
                "lg:sticky lg:top-0 lg:translate-x-0",
                open ? "translate-x-0" : "-translate-x-full"
            )}
        >
            {/* Brand */}
            <div className="flex h-16 shrink-0 items-center justify-between px-4.5">
                <Link
                    href="/dashboard"
                    onClick={onClose}
                    className="flex items-center gap-2.5"
                >
                    <span className="flex size-7.25 items-center justify-center rounded-lg bg-[#d7ff00] text-black">
                        <Plane size={17} strokeWidth={2.5} />
                    </span>

                    <span className="text-[15px] font-medium text-white">
                        Flight
                    </span>

                    <span className="rounded border border-[#444] px-1.5 py-0.5 text-[9px] tracking-wide text-[#aaa]">
                        ADMIN
                    </span>
                </Link>

                <button
                    onClick={onClose}
                    aria-label="Close sidebar"
                    className="rounded-md p-1 text-[#999] hover:bg-[#252525] lg:hidden"
                >
                    <X size={18} />
                </button>
            </div>

            <nav className="flex-1 space-y-5 overflow-y-auto px-3 pt-3">
                {navigationGroups.map((group) => (
                    <div key={group.label}>
                        <p className="mb-2 px-1 text-[10px] font-medium tracking-wide text-[#777]">
                            {group.label}
                        </p>

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const active = pathname.startsWith(item.href);
                                const Icon = item.icon;

                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={onClose}
                                        className={cn(
                                            "flex h-9.25 items-center gap-3 rounded-lg px-2.5",
                                            "text-[13px] transition-colors",
                                            active
                                                ? "bg-[#2a3010] text-white"
                                                : "text-[#a1a1a1] hover:bg-[#202020] hover:text-white"
                                        )}
                                    >
                                        <Icon
                                            size={16}
                                            strokeWidth={active ? 2.2 : 1.8}
                                            className={
                                                active ? "text-[#d7ff00]" : "text-[#a1a1a1]"
                                            }
                                        />

                                        <span>{item.label}</span>
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </nav>

            <div className="shrink-0 border-t border-[#252525] px-4 py-3">
                <button
                    className="flex w-full items-center gap-2.5 text-left"
                    aria-label="User account menu"
                >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#414141] text-[12px] text-white">
                        {user.initials}
                    </span>

                    <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12px] font-medium text-white">
                            {user.name}
                        </span>

                        <span className="mt-0.5 block truncate text-[11px] text-[#777]">
                            {user.role}
                        </span>
                    </span>

                    <ChevronsUpDown size={15} className="text-[#999]" />
                </button>
            </div>
        </aside>
    );
}
