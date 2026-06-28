export type Action =
  | "summarize"
  | "formalize"
  | "simplify"
  | "translate-en-fa"
  | "translate-fa-en"
  | "translate-en-de"
  | "translate-de-en"
  | "improve";

export interface TransformResult {
  success: boolean;
  output?: string;
  error?: string;
  action: Action;
  inputLength: number;
  outputLength?: number;
  duration?: number;
}

export interface HistoryItem {
  id: string;
  action: Action;
  input: string;
  output: string;
  timestamp: number;
}

export interface ActionConfig {
  id: Action;
  label: string;
  icon: string;
  description: string;
  group: "transform" | "translate";
}
