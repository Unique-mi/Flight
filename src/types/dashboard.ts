import type { LucideIcon } from "lucide-react";

export interface DashboardMetric {
    id: string;
    title: string;
    value: string;
    description: string;
    icon: LucideIcon;
    type?: "default" | "danger";
    size?: "normal" | "large";
}

export interface DashboardStatus {
    id: string;
    label: string;
    count: number;
    badgeClass: string;
}
