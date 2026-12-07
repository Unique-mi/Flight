"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plane, LayoutDashboard, Landmark, ChevronsUpDown } from "lucide-react";

interface SidebarProps {
    isCollapsed: boolean;
    isMobileOpen: boolean;
    onClose: () => void;
}

export default function Sidebar({
    isCollapsed,
    isMobileOpen,
    onClose,
}: SidebarProps) {
    const pathname = usePathname();

    const isDashboard = pathname === "/dashboard";
    const isFinance = pathname.startsWith("/finance-records");

    const profile = isFinance
        ? {
            name: "Hanna Bekele",
            initials: "HB",
            role: "Finance Admin",
        }
        : {
            name: "Meron Alemu",
            initials: "MA",
            role: "Full Admin",
        };

    const linkStyle =
        "flex h-9 items-center gap-3 rounded-md px-3 text-[13px] transition-colors";

    return (
        <aside
            className={`
                fixed inset-y-0 left-0 z-50
                flex flex-col
                border-r border-[#242424]
                bg-[#141414]
                transition-all duration-200 ease-in-out
                ${isCollapsed ? "w-60 lg:w-16" : "w-60"}
                ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
                lg:translate-x-0
            `}
        >
            <div
                className={`
                    flex h-16 shrink-0 items-center gap-3 px-4
                    ${isCollapsed ? "lg:justify-center lg:px-0" : ""}
                `}
            >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#d7ff00] text-black">
                    <Plane size={17} />
                </div>

                <span
                    className={`text-sm font-medium text-white ${isCollapsed ? "lg:hidden" : ""
                        }`}
                >
                    Flight
                </span>

                <span
                    className={`rounded border border-[#454545] px-1.5 py-0.5 text-[10px] text-[#aaa] ${isCollapsed ? "lg:hidden" : ""
                        }`}
                >
                    ADMIN
                </span>
            </div>

            <nav
                className={`flex-1 px-3 py-5 ${isCollapsed ? "lg:px-2" : ""
                    }`}
            >
                <p
                    className={`mb-2 text-[10px] font-medium tracking-wide text-[#777] ${isCollapsed ? "lg:hidden" : ""
                        }`}
                >
                    OPERATIONS
                </p>

                <Link
                    href="/dashboard"
                    onClick={onClose}
                    title={isCollapsed ? "Dashboard" : undefined}
                    aria-current={isDashboard ? "page" : undefined}
                    className={`${linkStyle} ${isCollapsed
                        ? "lg:justify-center lg:gap-0 lg:px-0"
                        : ""
                        } ${isDashboard
                            ? "bg-[#303414] text-white"
                            : "text-[#aaa] hover:bg-white/5 hover:text-white"
                        }`}
                >
                    <LayoutDashboard
                        size={16}
                        className={`shrink-0 ${isDashboard ? "text-[#d7ff00]" : ""
                            }`}
                    />

                    <span className={isCollapsed ? "lg:hidden" : ""}>
                        Dashboard
                    </span>
                </Link>

                <p
                    className={`mb-2 mt-5 text-[10px] font-medium tracking-wide text-[#777] ${isCollapsed ? "lg:hidden" : ""
                        }`}
                >
                    FINANCE
                </p>

                <Link
                    href="/finance-records"
                    onClick={onClose}
                    title={isCollapsed ? "Finance Records" : undefined}
                    aria-current={isFinance ? "page" : undefined}
                    className={`${linkStyle} ${isCollapsed
                        ? "lg:justify-center lg:gap-0 lg:px-0"
                        : ""
                        } ${isFinance
                            ? "bg-[#303414] text-white"
                            : "text-[#aaa] hover:bg-white/5 hover:text-white"
                        }`}
                >
                    <Landmark
                        size={16}
                        className={`shrink-0 ${isFinance ? "text-[#d7ff00]" : ""
                            }`}
                    />

                    <span className={isCollapsed ? "lg:hidden" : ""}>
                        Finance Records
                    </span>
                </Link>
            </nav>

            <div
                className={`border-t border-[#242424] p-4 ${isCollapsed ? "lg:px-2" : ""
                    }`}
            >
                <div
                    className={`flex items-center gap-3 ${isCollapsed ? "lg:justify-center" : ""
                        }`}
                >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#393939] text-xs text-white">
                        {profile.initials}
                    </div>

                    <div
                        className={`min-w-0 flex-1 ${isCollapsed ? "lg:hidden" : ""
                            }`}
                    >
                        <p className="truncate text-xs font-medium text-white">
                            {profile.name}
                        </p>

                        <p className="mt-0.5 text-xs text-[#777]">
                            {profile.role}
                        </p>
                    </div>

                    <ChevronsUpDown
                        size={15}
                        className={`shrink-0 text-[#888] ${isCollapsed ? "lg:hidden" : ""
                            }`}
                    />
                </div>
            </div>
        </aside>
    );
}
