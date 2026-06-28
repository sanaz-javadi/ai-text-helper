"use server";

import { groq, MODEL, MAX_TOKENS } from "@/lib/openai";
import { getPrompt } from "@/lib/prompts";
import { MAX_TEXT_LENGTH, MIN_TEXT_LENGTH } from "@/lib/utils";
import type { Action, TransformResult } from "@/types";

// Simple in-memory rate limiter (per-process, resets on redeploy)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 60_000;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT) return false;

  entry.count++;
  return true;
}

export async function transformText(
  text: string,
  action: Action,
  ip = "unknown"
): Promise<TransformResult> {
  const trimmed = text.trim();

  if (trimmed.length < MIN_TEXT_LENGTH) {
    return {
      success: false,
      error: `Text must be at least ${MIN_TEXT_LENGTH} characters.`,
      action,
      inputLength: trimmed.length,
    };
  }

  if (trimmed.length > MAX_TEXT_LENGTH) {
    return {
      success: false,
      error: `Text must be under ${MAX_TEXT_LENGTH} characters.`,
      action,
      inputLength: trimmed.length,
    };
  }

  if (!checkRateLimit(ip)) {
    return {
      success: false,
      error: "Rate limit reached. Please wait a minute before trying again.",
      action,
      inputLength: trimmed.length,
    };
  }

  const start = Date.now();

  try {
    const { system, userMessage } = getPrompt(action, trimmed);

    const completion = await groq.chat.completions.create({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      messages: [
        { role: "system", content: system },
        { role: "user", content: userMessage },
      ],
    });

    const output = completion.choices[0]?.message?.content?.trim() ?? "";

    if (!output) {
      return {
        success: false,
        error: "No output received from AI. Please try again.",
        action,
        inputLength: trimmed.length,
      };
    }

    return {
      success: true,
      output,
      action,
      inputLength: trimmed.length,
      outputLength: output.length,
      duration: Date.now() - start,
    };
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "An unexpected error occurred.";

    if (message.includes("401") || message.includes("invalid_api_key")) {
      return {
        success: false,
        error: "Invalid API key. Check your GROQ_API_KEY in .env.local.",
        action,
        inputLength: trimmed.length,
      };
    }
    if (message.includes("429") || message.includes("rate_limit")) {
      return {
        success: false,
        error: "Groq rate limit reached. Please wait a moment and try again.",
        action,
        inputLength: trimmed.length,
      };
    }

    return {
      success: false,
      error: `AI error: ${message}`,
      action,
      inputLength: trimmed.length,
    };
  }
}
