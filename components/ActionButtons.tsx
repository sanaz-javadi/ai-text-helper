"use client";

import { ACTION_CONFIGS, cn } from "@/lib/utils";
import type { Action, ActionConfig } from "@/types";
import {
  FileText,
  Briefcase,
  Sparkles,
  Wand2,
  Languages,
} from "lucide-react";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  FileText,
  Briefcase,
  Sparkles,
  Wand2,
  Languages,
};

const TRANSFORM_COLORS: Record<string, string> = {
  summarize: "data-[active=true]:bg-violet-600 data-[active=true]:border-violet-600 data-[active=true]:text-white hover:border-violet-400 hover:text-violet-400",
  formalize: "data-[active=true]:bg-blue-600 data-[active=true]:border-blue-600 data-[active=true]:text-white hover:border-blue-400 hover:text-blue-400",
  simplify: "data-[active=true]:bg-emerald-600 data-[active=true]:border-emerald-600 data-[active=true]:text-white hover:border-emerald-400 hover:text-emerald-400",
  improve: "data-[active=true]:bg-amber-600 data-[active=true]:border-amber-600 data-[active=true]:text-white hover:border-amber-400 hover:text-amber-400",
};

interface ActionButtonsProps {
  selected: Action;
  onChange: (action: Action) => void;
  disabled?: boolean;
}

function ActionButton({
  config,
  isActive,
  onClick,
  disabled,
  colorClass,
}: {
  config: ActionConfig;
  isActive: boolean;
  onClick: () => void;
  disabled?: boolean;
  colorClass?: string;
}) {
  const Icon = ICONS[config.icon];

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      data-active={isActive}
      title={config.description}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-lg border text-sm font-medium transition-all duration-150",
        "border-zinc-700 text-zinc-400 bg-transparent",
        "disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none",
        colorClass ??
          "data-[active=true]:bg-brand-600 data-[active=true]:border-brand-600 data-[active=true]:text-white hover:border-brand-400 hover:text-brand-400"
      )}
    >
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      <span>{config.label}</span>
    </button>
  );
}

export function ActionButtons({ selected, onChange, disabled }: ActionButtonsProps) {
  const transforms = ACTION_CONFIGS.filter((c) => c.group === "transform");
  const translates = ACTION_CONFIGS.filter((c) => c.group === "translate");

  return (
    <div className="space-y-3">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
          Transform
        </p>
        <div className="flex flex-wrap gap-2">
          {transforms.map((config) => (
            <ActionButton
              key={config.id}
              config={config}
              isActive={selected === config.id}
              onClick={() => onChange(config.id)}
              disabled={disabled}
              colorClass={TRANSFORM_COLORS[config.id]}
            />
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
          Translate
        </p>
        <div className="flex flex-wrap gap-2">
          {translates.map((config) => (
            <ActionButton
              key={config.id}
              config={config}
              isActive={selected === config.id}
              onClick={() => onChange(config.id)}
              disabled={disabled}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
