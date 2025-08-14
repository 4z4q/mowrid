import { ArrowDown, ArrowRight, ArrowUp } from "lucide-react";
import {
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
} from "lucide-react";

export const labels = [
  {
    value: "bug",
    label: "Bug",
  },
  {
    value: "feature",
    label: "Feature",
  },
  {
    value: "documentation",
    label: "Documentation",
  },
];

export const statuses = [
  {
    value: "pending",
    label: "قيد المراجعة",
    icon: ClockIcon,
  },

  {
    value: "confirmed",
    label: "تم التأكيد",
    icon: CheckCircleIcon,
  },
  {
    value: "cancelled",
    label: "ملغية",
    icon: XCircleIcon,
  },
];

export const priorities = [
  {
    label: "Low",
    value: "low",
    icon: ArrowDown,
  },
  {
    label: "Medium",
    value: "medium",
    icon: ArrowRight,
  },
  {
    label: "High",
    value: "high",
    icon: ArrowUp,
  },
];
