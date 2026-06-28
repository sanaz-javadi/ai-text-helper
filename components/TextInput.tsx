"use client";

import { useRef, useCallback } from "react";
import { cn, MAX_TEXT_LENGTH, MIN_TEXT_LENGTH } from "@/lib/utils";
import { Loader2, Send, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

export function TextInput({ value, onChange, onSubmit, isLoading }: TextInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const charCount = value.length;
  const isOverLimit = charCount > MAX_TEXT_LENGTH;
  const isTooShort = charCount > 0 && charCount < MIN_TEXT_LENGTH;
  const canSubmit = charCount >= MIN_TEXT_LENGTH && !isOverLimit && !isLoading;

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && canSubmit) {
        e.preventDefault();
        onSubmit();
      }
    },
    [canSubmit, onSubmit]
  );

  const handleClear = useCallback(() => {
    onChange("");
    textareaRef.current?.focus();
  }, [onChange]);

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-semibold text-zinc-300">
          Input Text
        </label>
        <AnimatePresence>
          {value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={handleClear}
              className="flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <X className="w-3 h-3" />
              Clear
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      <div className="relative flex-1">
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste or type your text here…"
          disabled={isLoading}
          className={cn(
            "w-full h-full min-h-[280px] resize-none rounded-xl border px-4 py-3 text-sm leading-relaxed",
            "bg-zinc-900 text-zinc-100 placeholder:text-zinc-600",
            "focus:outline-none focus:ring-2 focus:ring-offset-0 transition-all",
            isOverLimit
              ? "border-red-500 focus:ring-red-500/30"
              : isTooShort
              ? "border-amber-500/50 focus:ring-amber-500/20"
              : "border-zinc-700 focus:ring-brand-500/30 focus:border-brand-500"
          )}
        />
      </div>

      <div className="flex items-center justify-between mt-3">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "text-xs tabular-nums",
              isOverLimit
                ? "text-red-400 font-medium"
                : isTooShort
                ? "text-amber-400"
                : "text-zinc-500"
            )}
          >
            {charCount.toLocaleString()} / {MAX_TEXT_LENGTH.toLocaleString()}
          </span>
          {isTooShort && (
            <span className="text-xs text-amber-400">
              {MIN_TEXT_LENGTH - charCount} more chars needed
            </span>
          )}
        </div>

        <motion.button
          onClick={onSubmit}
          disabled={!canSubmit}
          whileTap={{ scale: 0.96 }}
          className={cn(
            "flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-150",
            canSubmit
              ? "bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-900/30"
              : "bg-zinc-800 text-zinc-600 cursor-not-allowed"
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Processing…
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Transform
              <kbd className="hidden sm:inline-flex ml-1 text-[10px] opacity-60 font-mono bg-brand-800 px-1 rounded">
                ⌘↵
              </kbd>
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
}
