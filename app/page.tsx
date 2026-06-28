"use client";

import { useState, useCallback, useTransition } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { History } from "lucide-react";

import { Header } from "@/components/Header";
import { ActionButtons } from "@/components/ActionButtons";
import { TextInput } from "@/components/TextInput";
import { OutputPanel } from "@/components/OutputPanel";
import { HistoryPanel } from "@/components/HistoryPanel";
import { transformText } from "@/app/actions/transform";
import { useHistory } from "@/hooks/useHistory";

import type { Action, TransformResult, HistoryItem } from "@/types";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [selectedAction, setSelectedAction] = useState<Action>("summarize");
  const [result, setResult] = useState<TransformResult | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const [isPending, startTransition] = useTransition();

  const { items: historyItems, addItem, clearHistory } = useHistory();

  const handleTransform = useCallback(() => {
    if (!inputText.trim()) return;

    startTransition(async () => {
      const toastId = toast.loading("Processing…");
      try {
        const res = await transformText(inputText, selectedAction);
        setResult(res);

        if (res.success && res.output) {
          toast.success("Done!", { id: toastId });
          addItem({ action: selectedAction, input: inputText, output: res.output });
        } else {
          toast.error(res.error ?? "Something went wrong", { id: toastId });
        }
      } catch (err) {
        toast.error("Unexpected error. Please try again.", { id: toastId });
        setResult({
          success: false,
          error: err instanceof Error ? err.message : "Unknown error",
          action: selectedAction,
          inputLength: inputText.length,
        });
      }
    });
  }, [inputText, selectedAction, addItem]);

  const handleHistorySelect = useCallback((item: HistoryItem) => {
    setInputText(item.input);
    setSelectedAction(item.action);
    setResult({
      success: true,
      output: item.output,
      action: item.action,
      inputLength: item.input.length,
      outputLength: item.output.length,
    });
    setShowHistory(false);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mb-2">
            Transform your text with AI
          </h1>
          <p className="text-zinc-500 text-sm sm:text-base max-w-md mx-auto">
            Summarize, rewrite, simplify, or translate — in seconds.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mb-6 p-4 rounded-xl border border-zinc-800 bg-zinc-900/50"
        >
          <ActionButtons
            selected={selectedAction}
            onChange={setSelectedAction}
            disabled={isPending}
          />
        </motion.div>

        {/* Main panels */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 min-h-[380px] flex flex-col">
            <TextInput
              value={inputText}
              onChange={setInputText}
              onSubmit={handleTransform}
              isLoading={isPending}
            />
          </div>

          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 min-h-[380px] flex flex-col">
            <OutputPanel result={result} isLoading={isPending} />
          </div>
        </motion.div>

        {/* Footer bar */}
        <div className="flex items-center justify-between mt-4 text-xs text-zinc-600">
          <span>
            Tip: Press{" "}
            <kbd className="font-mono bg-zinc-800 px-1 py-0.5 rounded text-zinc-500 text-[10px]">
              ⌘↵
            </kbd>{" "}
            to transform
          </span>

          <button
            onClick={() => setShowHistory((v) => !v)}
            className="flex items-center gap-1.5 hover:text-zinc-400 transition-colors"
          >
            <History className="w-3.5 h-3.5" />
            History
            {historyItems.length > 0 && (
              <span className="bg-zinc-800 text-zinc-500 px-1.5 py-0.5 rounded-full text-[10px]">
                {historyItems.length}
              </span>
            )}
          </button>
        </div>
      </main>

      {/* History Sidebar */}
      <AnimatePresence>
        {showHistory && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHistory(false)}
              className="fixed inset-0 bg-black/40 z-30"
            />
            <HistoryPanel
              items={historyItems}
              onSelect={handleHistorySelect}
              onClear={clearHistory}
              onClose={() => setShowHistory(false)}
            />
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
