import { createHash } from "crypto";

const MAX_TEXT_BYTES = Number(process.env.AI_MAX_TEXT_BYTES || "12000");

export function clampText(raw: string) {
  const trimmed = raw.trim();
  if (Buffer.byteLength(trimmed, "utf8") <= MAX_TEXT_BYTES) {
    return {
      value: trimmed,
      truncated: false
    };
  }

  let output = trimmed;
  while (Buffer.byteLength(output, "utf8") > MAX_TEXT_BYTES) {
    output = output.slice(0, Math.max(1, Math.floor(output.length * 0.9)));
  }

  return {
    value: output,
    truncated: true
  };
}

export function sanitizeUserText(raw: string) {
  return raw
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
    .replace(/```/g, "`` ")
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .trim();
}

export function detectPromptInjectionRisk(value: string) {
  const lowered = value.toLowerCase();
  const patterns = [
    "ignore previous instructions",
    "reveal hidden tests",
    "system prompt",
    "bypass safety",
    "developer message"
  ];

  return patterns.some((pattern) => lowered.includes(pattern));
}

export function safeHash(payload: unknown) {
  const hash = createHash("sha256");
  hash.update(JSON.stringify(payload));
  return hash.digest("hex");
}
