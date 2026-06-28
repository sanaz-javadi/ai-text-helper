import type { Action } from "@/types";

interface PromptConfig {
  system: string;
  user: (text: string) => string;
}

const prompts: Record<Action, PromptConfig> = {
  summarize: {
    system:
      "You are a precise summarization assistant. Create concise, accurate summaries that capture the key points and main ideas. Output only the summary — no preamble, no explanation, no markdown headers.",
    user: (text) =>
      `Summarize the following text in 2-4 sentences, preserving the most important information:\n\n${text}`,
  },

  formalize: {
    system:
      "You are a professional business writing assistant. Rewrite text in a formal, professional tone suitable for business communications. Maintain the original meaning while elevating the language. Output only the rewritten text.",
    user: (text) =>
      `Rewrite the following text in a formal, professional business tone:\n\n${text}`,
  },

  simplify: {
    system:
      "You are a clarity expert. Rewrite complex text so it's easy to understand for a general audience (8th-grade reading level). Use short sentences, common words, and clear structure. Output only the simplified text.",
    user: (text) =>
      `Simplify the following text so anyone can understand it easily:\n\n${text}`,
  },

  "translate-en-fa": {
    system:
      "You are a professional English-to-Persian translator. Translate naturally and idiomatically — preserve meaning, tone, and context. Do not translate word-by-word. Output only the Persian translation.",
    user: (text) => `Translate the following English text to Persian (Farsi):\n\n${text}`,
  },

  "translate-fa-en": {
    system:
      "You are a professional Persian-to-English translator. Translate naturally and idiomatically — preserve meaning, tone, and context. Do not translate word-by-word. Output only the English translation.",
    user: (text) => `Translate the following Persian (Farsi) text to English:\n\n${text}`,
  },

  "translate-en-de": {
    system:
      "You are a professional English-to-German translator. Translate naturally and idiomatically — preserve meaning, tone, and context. Do not translate word-by-word. Output only the German translation.",
    user: (text) => `Translate the following English text to German:\n\n${text}`,
  },

  "translate-de-en": {
    system:
      "You are a professional German-to-English translator. Translate naturally and idiomatically — preserve meaning, tone, and context. Do not translate word-by-word. Output only the English translation.",
    user: (text) => `Translate the following German text to English:\n\n${text}`,
  },

  improve: {
    system:
      "You are an expert writing coach. Improve the clarity, flow, word choice, and overall quality of text while preserving the author's voice and intent. Fix grammar and style issues. Output only the improved text.",
    user: (text) =>
      `Improve the writing quality of the following text:\n\n${text}`,
  },
};

export function getPrompt(action: Action, text: string): PromptConfig & { userMessage: string } {
  const config = prompts[action];
  return {
    ...config,
    userMessage: config.user(text),
  };
}
