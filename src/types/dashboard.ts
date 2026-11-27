import type { LucideIcon } from "lucide-react";

export interface MetricCardData {
    title: string;
    value: string;
    description: string;
    icon: LucideIcon;
}

export interface ExceptionCardData {
    title: string;
    value: number;
    description: string;
    icon: LucideIcon;
}

export type StatusTone =
    | "warning"
    | "success"
    | "danger"
    | "info"
    | "muted";

export interface StatusItem {
    label: string;
    count: number;
    tone: StatusTone;
}

export interface StatusBreakdownData {
    title: string;
    total: number;
    items: StatusItem[];
}
