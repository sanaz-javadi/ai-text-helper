"use client";

import { motion, AnimatePresence } from "framer-motion";
import { History, ChevronRight, Trash2, X } from "lucide-react";
import { cn, getActionConfig, truncate } from "@/lib/utils";
import type { HistoryItem } from "@/types";

interface HistoryPanelProps {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
  onClose: () => void;
}

export function HistoryPanel({ items, onSelect, onClear, onClose }: HistoryPanelProps) {
  return (
    <motion.div
      initial={{ x: "100%", opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: "100%", opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed right-0 top-14 bottom-0 w-80 bg-zinc-950 border-l border-zinc-800 z-40 flex flex-col shadow-2xl"
    >
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-zinc-500" />
          <span className="text-sm font-semibold text-zinc-300">History</span>
          {items.length > 0 && (
            <span className="text-xs px-1.5 py-0.5 rounded-full bg-zinc-800 text-zinc-500">
              {items.length}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {items.length > 0 && (
            <button
              onClick={onClear}
              className="p-1.5 rounded-md text-zinc-600 hover:text-red-400 hover:bg-red-950/30 transition-colors"
              title="Clear history"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-md text-zinc-600 hover:text-zinc-300 hover:bg-zinc-800 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <AnimatePresence>
          {items.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full text-center px-6 py-12"
            >
              <History className="w-8 h-8 text-zinc-700 mb-3" />
              <p className="text-sm text-zinc-600">No history yet</p>
              <p className="text-xs text-zinc-700 mt-1">
                Your transformations will appear here
              </p>
            </motion.div>
          ) : (
            <div className="divide-y divide-zinc-800/50">
              {items.map((item, i) => {
                const config = getActionConfig(item.action);
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => onSelect(item)}
                    className="w-full text-left px-4 py-3 hover:bg-zinc-800/50 transition-colors group"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className={cn(
                              "text-xs px-1.5 py-0.5 rounded font-medium",
                              "bg-zinc-800 text-zinc-400 border border-zinc-700"
                            )}
                          >
                            {config?.label ?? item.action}
                          </span>
                          <span className="text-[10px] text-zinc-700">
                            {new Date(item.timestamp).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 truncate">
                          {truncate(item.input, 60)}
                        </p>
                        <p className="text-xs text-zinc-600 truncate mt-0.5">
                          → {truncate(item.output, 60)}
                        </p>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-zinc-700 group-hover:text-zinc-500 shrink-0 mt-1 transition-colors" />
                    </div>
                  </motion.button>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
