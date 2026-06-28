"use client";

import { useState, useEffect, useCallback } from "react";
import type { HistoryItem } from "@/types";
import { HISTORY_STORAGE_KEY, MAX_HISTORY_ITEMS } from "@/lib/utils";

function loadHistory(): HistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as HistoryItem[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(items: HistoryItem[]) {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // storage quota exceeded — silently ignore
  }
}

export function useHistory() {
  const [items, setItems] = useState<HistoryItem[]>([]);

  useEffect(() => {
    setItems(loadHistory());
  }, []);

  const addItem = useCallback((item: Omit<HistoryItem, "id" | "timestamp">) => {
    setItems((prev) => {
      const next: HistoryItem[] = [
        { ...item, id: crypto.randomUUID(), timestamp: Date.now() },
        ...prev,
      ].slice(0, MAX_HISTORY_ITEMS);
      saveHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setItems([]);
    localStorage.removeItem(HISTORY_STORAGE_KEY);
  }, []);

  return { items, addItem, clearHistory };
}
