import {
    exceptionMetrics,
    salesMetrics,
    paymentMetrics,
    routeMetrics,
    parentAgencyMetrics,
    parentAgencyStatus,
    subAgentMetrics,
    subAgentStatus,
} from "@/data/dashboard";

import { MetricCard } from "./metric-card";
import { ExceptionCard } from "./exception-card";
import { MetricSection } from "./metric-section";
import { StatusBreakdownCard } from "./status-breakdown-card";

export function DashboardPage() {
    return (
        <div className="space-y-6">
            <div className="space-y-1">
                <h1 className="text-[25px] font-semibold tracking-tight text-white">
                    Dashboard
                </h1>

                <p className="text-[13px] leading-5 text-[#999]">
                    Real-time booking performance, ticketing status, revenue and
                    agency network across Star Flight.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-6 xl:grid-cols-4">

                <MetricSection
                    title="Exception Monitoring"
                    className="xl:col-span-2"
                    titleClassName="text-[#ff9090]"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {exceptionMetrics.map((metric) => (
                            <ExceptionCard
                                key={metric.title}
                                metric={metric}
                            />
                        ))}
                    </div>
                </MetricSection>

                <MetricSection
                    title="Sales & Volume"
                    className="xl:col-span-2"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {salesMetrics.map((metric) => (
                            <MetricCard
                                key={metric.title}
                                metric={metric}
                            />
                        ))}
                    </div>
                </MetricSection>

                <MetricSection
                    title="Payment Status"
                    className="xl:col-span-2"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {paymentMetrics.map((metric) => (
                            <MetricCard
                                key={metric.title}
                                metric={metric}
                            />
                        ))}
                    </div>
                </MetricSection>

                <MetricSection
                    title="Route Scope"
                    className="xl:col-span-2"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {routeMetrics.map((metric) => (
                            <MetricCard
                                key={metric.title}
                                metric={metric}
                            />
                        ))}
                    </div>
                </MetricSection>

                <MetricSection
                    title="Agents (Parent Agencies)"
                    className="xl:col-span-2"
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {parentAgencyMetrics.map((metric) => (
                            <MetricCard
                                key={metric.title}
                                metric={metric}
                                tall
                            />
                        ))}

                        <StatusBreakdownCard
                            data={parentAgencyStatus}
                        />
                    </div>
                </MetricSection>

                <MetricSection
                    title="Sub-agents"
                    className="xl:col-span-2"
                    action={
                        <select
                            aria-label="Filter by parent agency"
                            defaultValue="all"
                            className="h-8 w-47.5 max-w-[55%] rounded-md border border-[#383838] bg-[#141414] px-2.5 text-[11px] text-[#858585] outline-none transition-colors focus:border-[#d7ff00]"
                        >
                            <option value="all">All parent agencies</option>
                        </select>
                    }
                >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        {subAgentMetrics.map((metric) => (
                            <MetricCard
                                key={metric.title}
                                metric={metric}
                                tall
                            />
                        ))}

                        <StatusBreakdownCard
                            data={subAgentStatus}
                        />
                    </div>
                </MetricSection>

            </div>
        </div>
    );
}
