import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Action, ActionConfig } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const ACTION_CONFIGS: ActionConfig[] = [
  {
    id: "summarize",
    label: "Summarize",
    icon: "FileText",
    description: "Condense text into key points",
    group: "transform",
  },
  {
    id: "formalize",
    label: "Formalize",
    icon: "Briefcase",
    description: "Rewrite in professional tone",
    group: "transform",
  },
  {
    id: "simplify",
    label: "Simplify",
    icon: "Sparkles",
    description: "Make easier to understand",
    group: "transform",
  },
  {
    id: "improve",
    label: "Improve",
    icon: "Wand2",
    description: "Enhance writing quality",
    group: "transform",
  },
  {
    id: "translate-en-fa",
    label: "EN → FA",
    icon: "Languages",
    description: "English to Persian",
    group: "translate",
  },
  {
    id: "translate-fa-en",
    label: "FA → EN",
    icon: "Languages",
    description: "Persian to English",
    group: "translate",
  },
  {
    id: "translate-en-de",
    label: "EN → DE",
    icon: "Languages",
    description: "English to German",
    group: "translate",
  },
  {
    id: "translate-de-en",
    label: "DE → EN",
    icon: "Languages",
    description: "German to English",
    group: "translate",
  },
];

export function getActionConfig(action: Action): ActionConfig | undefined {
  return ACTION_CONFIGS.find((c) => c.id === action);
}

export function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(1)}s`;
}

export function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  return text.slice(0, max) + "…";
}

export const HISTORY_STORAGE_KEY = "ai-text-helper:history";
export const MAX_HISTORY_ITEMS = 20;
export const MIN_TEXT_LENGTH = 10;
export const MAX_TEXT_LENGTH = 5000;
