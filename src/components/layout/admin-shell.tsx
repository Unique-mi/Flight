"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";

import { AppSidebar } from "./app-sidebar";
import { Topbar } from "./topbar";

interface AdminShellProps {
    children: React.ReactNode;
}

export function AdminShell({ children }: AdminShellProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const pathname = usePathname();

    const closeSidebar = () => setSidebarOpen(false);

    return (
        <div className="flex min-h-screen bg-[#0b0b0b]">
            {sidebarOpen && (
                <button
                    aria-label="Close navigation"
                    onClick={closeSidebar}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                />
            )}

            <AppSidebar
                pathname={pathname}
                open={sidebarOpen}
                onClose={closeSidebar}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <Topbar
                    onMenuClick={() => setSidebarOpen((current) => !current)}
                />

                <main className="min-w-0 flex-1 px-5 py-6 md:px-8 md:py-7">
                    {children}
                </main>
            </div>
        </div>
    );
}
