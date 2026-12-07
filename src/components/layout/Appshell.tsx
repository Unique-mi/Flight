"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

interface AppshellProps {
    children: ReactNode;
}

export default function Appshell({
    children,
}: AppshellProps) {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const [isMobileOpen, setIsMobileOpen] = useState(false);

    return (
        <div className="min-h-screen bg-[#0b0b0b]">

            {isMobileOpen && (
                <button
                    type="button"
                    aria-label="Close navigation"
                    onClick={() => setIsMobileOpen(false)}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                />
            )}

            <Sidebar
                isCollapsed={isCollapsed}
                isMobileOpen={isMobileOpen}
                onClose={() => setIsMobileOpen(false)}
            />

            <div
                className={`
                    min-h-screen min-w-0
                    transition-all duration-200 ease-in-out
                    ${isCollapsed ? "lg:pl-16" : "lg:pl-60"}
                `}
            >
                <Topbar
                    isCollapsed={isCollapsed}
                    onCollapseClick={() =>
                        setIsCollapsed((previous) => !previous)
                    }
                    onMenuClick={() => setIsMobileOpen(true)}
                />

                <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-8">
                    {children}
                </main>
            </div>

        </div>
    );
}
