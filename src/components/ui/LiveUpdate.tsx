"use client";

import { useEffect, useState } from "react";

export default function LiveUpdate() {
    const [secondsAgo, setSecondsAgo] = useState(0);

    useEffect(() => {
        const interval = window.setInterval(() => {
            setSecondsAgo((previous) => {
                return previous >= 120 ? 0 : previous + 1;
            });
        }, 1000);

        return () => window.clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center gap-2 rounded-full border border-[#242424] bg-[#151515] px-3 py-1.5 text-xs text-[#999]">
            <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-400 opacity-50" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime-400" />
            </span>

            <span>
                Live · updated {secondsAgo}s ago
            </span>
        </div>
    );
}
