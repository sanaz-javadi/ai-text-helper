"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Clock, ArrowDownUp, Sparkles } from "lucide-react";
import { cn, formatDuration, getActionConfig } from "@/lib/utils";
import type { TransformResult } from "@/types";
import toast from "react-hot-toast";

interface OutputPanelProps {
  result: TransformResult | null;
  isLoading: boolean;
}

function SkeletonLoader() {
  return (
    <div className="space-y-3 p-4" aria-label="Loading result…">
      {[100, 90, 75, 85, 60].map((w, i) => (
        <div
          key={i}
          className="h-4 rounded-md"
          style={{
            width: `${w}%`,
            background:
              "linear-gradient(90deg, #27272a 25%, #3f3f46 50%, #27272a 75%)",
            backgroundSize: "200% 100%",
            animation: `shimmer 1.5s infinite ${i * 0.1}s`,
          }}
        />
      ))}
    </div>
  );
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-full text-center py-12 px-6"
    >
      <div className="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center mb-4">
        <Sparkles className="w-6 h-6 text-zinc-600" />
      </div>
      <p className="text-sm font-medium text-zinc-500">No output yet</p>
      <p className="text-xs text-zinc-600 mt-1 max-w-[200px]">
        Select an action and click Transform to see results here
      </p>
    </motion.div>
  );
}

export function OutputPanel({ result, isLoading }: OutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    if (!result?.output) return;
    try {
      await navigator.clipboard.writeText(result.output);
      setCopied(true);
      toast.success("Copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy");
    }
  }, [result?.output]);

  const actionConfig = result ? getActionConfig(result.action) : null;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <label className="text-sm font-semibold text-zinc-300">Output</label>
          <AnimatePresence>
            {actionConfig && result?.success && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400 border border-zinc-700"
              >
                {actionConfig.label}
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {result?.output && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleCopy}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
                copied
                  ? "border-emerald-600 text-emerald-400 bg-emerald-950/30"
                  : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 bg-transparent"
              )}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div
        className={cn(
          "relative flex-1 rounded-xl border overflow-hidden",
          result?.success === false
            ? "border-red-800 bg-red-950/20"
            : "border-zinc-700 bg-zinc-900"
        )}
      >
        {isLoading ? (
          <SkeletonLoader />
        ) : !result ? (
          <EmptyState />
        ) : !result.success ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4"
          >
            <p className="text-sm text-red-400 font-medium">Error</p>
            <p className="text-sm text-red-300/80 mt-1">{result.error}</p>
          </motion.div>
        ) : (
          <motion.div
            key={result.output}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full overflow-auto"
          >
            <p
              className={cn(
                "px-4 py-3 text-sm leading-relaxed text-zinc-100 whitespace-pre-wrap min-h-[280px]",
                result.action.startsWith("translate-") &&
                  result.action.endsWith("-fa") &&
                  "font-[Vazirmatn,_sans-serif] text-right leading-loose"
              )}
              dir={result.action.endsWith("-fa") ? "rtl" : "ltr"}
            >
              {result.output}
            </p>
          </motion.div>
        )}
      </div>

      {result?.success && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center gap-4 mt-3 text-xs text-zinc-600"
        >
          {result.duration !== undefined && (
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formatDuration(result.duration)}
            </span>
          )}
          {result.inputLength && result.outputLength && (
            <span className="flex items-center gap-1">
              <ArrowDownUp className="w-3 h-3" />
              {result.inputLength.toLocaleString()} → {result.outputLength.toLocaleString()} chars
            </span>
          )}
        </motion.div>
      )}
    </div>
  );
}
