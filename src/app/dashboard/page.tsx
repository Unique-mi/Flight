"use client";

import { useState } from "react";
import { X, ChevronDown } from "lucide-react";
import MetricCard from "@/components/dashboard/MetricCard";
import StatusBreakdownCard from "@/components/dashboard/StatusBreakdownCard";

import {
    exceptionMetrics,
    salesMetrics,
    paymentMetrics,
    routeMetrics,
    agentMetrics,
    subAgentMetrics,
    agentStatuses,
    subAgentAgencyData,
    paidNotIssuedTickets,
} from "@/data/dashboard-data";

type ParentAgency = keyof typeof subAgentAgencyData;


export default function DashboardPage() {
    const [selectedParentAgency, setSelectedParentAgency] =
        useState<ParentAgency>("All parent agencies");

    const currentSubAgentStatuses =
        subAgentAgencyData[selectedParentAgency];

    const subAgentTotal = currentSubAgentStatuses.reduce(
        (sum, item) => sum + item.count,
        0
    );

    const [showPaidNotIssued, setShowPaidNotIssued] = useState(false);

    const currentSubAgentMetric = { ...subAgentMetrics[0], value: subAgentTotal.toLocaleString() };

    return (
        <>
            <section>
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold tracking-tight text-white">
                        Dashboard
                    </h1>

                    <p className="mt-1 text-sm text-[#999]">
                        Real-time booking performance, ticketing status,
                        revenue and agency network across Star Flight.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-x-4 gap-y-6 md:grid-cols-2 xl:grid-cols-4">

                    <h2 className="text-[11px] font-medium uppercase tracking-wide text-[#ff9999] md:col-span-2">
                        Exception Monitoring
                    </h2>

                    <h2 className="text-[11px] font-medium uppercase tracking-wide text-[#777] md:col-span-2">
                        Sales & Volume
                    </h2>

                    {exceptionMetrics.map((item) => (
                        <MetricCard
                            key={item.id}
                            item={item}
                            onClick={item.title === "Paid / Not Issued"
                                ? () => setShowPaidNotIssued(true)
                                : undefined
                            }
                        />
                    ))}

                    {salesMetrics.map((item) => (
                        <MetricCard
                            key={item.id}
                            item={item}
                        />
                    ))}

                    <h2 className="text-[11px] font-medium uppercase tracking-wide text-[#777] md:col-span-2">
                        Payment Status
                    </h2>

                    <h2 className="text-[11px] font-medium uppercase tracking-wide text-[#777] md:col-span-2">
                        Route Scope
                    </h2>

                    {paymentMetrics.map((item) => (
                        <MetricCard
                            key={item.id}
                            item={item}
                        />
                    ))}

                    {routeMetrics.map((item) => (
                        <MetricCard
                            key={item.id}
                            item={item}
                        />
                    ))}

                    <h2 className="text-[11px] font-medium uppercase tracking-wide text-[#aaa] md:col-span-2">
                        Agents (Parent Agencies)
                    </h2>

                    <div className="flex items-center justify-between gap-3 md:col-span-2">
                        <h2 className="text-[11px] font-medium uppercase tracking-wide text-[#aaa]">
                            Sub-agents
                        </h2>

                        <div className="relative">
                            <select
                                value={selectedParentAgency}
                                onChange={(event) =>
                                    setSelectedParentAgency(
                                        event.target.value as ParentAgency
                                    )
                                }
                                aria-label="Filter sub-agents by parent agency"
                                className="h-8 w-48 appearance-none rounded-lg border border-[#3a3a3a] bg-[#141414] pl-3 pr-8 text-xs text-[#999] outline-none transition-colors focus:border-[#d7ff00]"
                            >
                                <option value="All parent agencies">
                                    All parent agencies
                                </option>

                                <option value="Selam Travel & Tours">
                                    Selam Travel & Tours
                                </option>

                                <option value="Abay Air Services">
                                    Abay Air Services
                                </option>
                            </select>

                            <ChevronDown
                                size={14}
                                className="pointer-events-none absolute right-2.5 top-2.5 text-[#888]"
                            />
                        </div>
                    </div>

                    {agentMetrics.map((item) => (
                        <MetricCard
                            key={item.id}
                            item={item}
                        />
                    ))}

                    <StatusBreakdownCard
                        items={agentStatuses}
                    />

                    <MetricCard
                        item={currentSubAgentMetric}
                    />

                    <StatusBreakdownCard
                        items={currentSubAgentStatuses}
                    />

                </div>
            </section>

            {showPaidNotIssued && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
                    onClick={() => setShowPaidNotIssued(false)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="detail-title"
                        onClick={(event) => event.stopPropagation()}
                        className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-xl border border-[#303030] bg-[#171717] p-5 shadow-2xl"
                    >
                        <div className="flex items-center justify-between">
                            <h2
                                id="detail-title"
                                className="text-sm font-medium text-white"
                            >
                                Paid / Not Issued
                            </h2>

                            <button
                                type="button"
                                onClick={() => setShowPaidNotIssued(false)}
                                className="text-[#999] transition-colors hover:text-white"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <p className="mt-5 text-3xl font-semibold text-white">
                            {paidNotIssuedTickets.length}
                        </p>

                        <p className="mt-2 text-sm text-[#999]">
                            Ticketing failed after payment
                        </p>

                        <div className="mt-5 space-y-3">
                            {paidNotIssuedTickets.map((ticket) => (
                                <div
                                    key={ticket.id}
                                    className="flex items-center justify-between gap-2 rounded-lg border border-[#303030] bg-[#202020] p-3"
                                >
                                    <span className="text-sm text-white">
                                        {ticket.id}
                                    </span>

                                    <span className="text-xs text-[#999]">
                                        {ticket.route}
                                    </span>

                                    <span className="rounded-md bg-[#123c2a] px-2 py-1 text-[10px] text-[#4ade80]">
                                        Paid
                                    </span>
                                </div>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowPaidNotIssued(false)}
                            className="mt-6 w-full rounded-lg bg-[#d7ff00] py-2 text-sm font-medium text-black transition-colors hover:bg-[#c5e900]"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </>
    );
}
