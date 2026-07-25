import { ClipboardList, Flame, Wind, Mountain, type LucideIcon } from "lucide-react"
import type { EnergyType } from "@/lib/quiz-data"

export const TYPE_ICON: Record<EnergyType, LucideIcon> = {
  planner: ClipboardList,
  firefighter: Flame,
  freespirit: Wind,
  rock: Mountain,
}

/** Tailwind classes for each type's accent color (text/bg/border/ring). */
export const TYPE_CLASSES: Record<
  EnergyType,
  { text: string; bg: string; bgSoft: string; border: string; ring: string }
> = {
  planner: {
    text: "text-planner",
    bg: "bg-planner text-planner-foreground",
    bgSoft: "bg-planner/10",
    border: "border-planner",
    ring: "ring-planner",
  },
  firefighter: {
    text: "text-firefighter",
    bg: "bg-firefighter text-firefighter-foreground",
    bgSoft: "bg-firefighter/10",
    border: "border-firefighter",
    ring: "ring-firefighter",
  },
  freespirit: {
    text: "text-freespirit",
    bg: "bg-freespirit text-freespirit-foreground",
    bgSoft: "bg-freespirit/10",
    border: "border-freespirit",
    ring: "ring-freespirit",
  },
  rock: {
    text: "text-rock",
    bg: "bg-rock text-rock-foreground",
    bgSoft: "bg-rock/10",
    border: "border-rock",
    ring: "ring-rock",
  },
}
