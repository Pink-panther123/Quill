/**
 * Fabricated "AI" generation. Nothing here calls a real model -- these are
 * plain string heuristics that produce plausible-looking output for a demo.
 * See CLAUDE.md for exactly where a real Anthropic integration would replace
 * this file's callers.
 */

const STOPWORDS = new Set([
  "the", "a", "an", "and", "or", "but", "of", "to", "in", "on", "for",
  "with", "is", "are", "was", "were", "this", "that", "it", "as", "at",
  "by", "be", "we", "you", "your", "our", "i", "will", "have", "has",
]);

function extractKeywords(body: string, count: number): string[] {
  const words = body
    .split(/\s+/)
    .map((w) => w.replace(/[^a-zA-Z0-9'-]/g, ""))
    .filter((w) => w.length > 3 && !STOPWORDS.has(w.toLowerCase()));

  const unique = Array.from(new Set(words.map((w) => w.toLowerCase())));
  const ranked = unique.sort((a, b) => b.length - a.length);
  const picks = ranked.slice(0, count);

  return picks.map((w) => w.charAt(0).toUpperCase() + w.slice(1));
}

function firstFragment(body: string, maxLength = 60): string {
  const firstSentence = body.split(/[.!?\n]/)[0]?.trim();
  if (firstSentence && firstSentence.length > 0) {
    return firstSentence.length > maxLength
      ? firstSentence.slice(0, maxLength).trim() + "…"
      : firstSentence;
  }
  return "This Week's Newsletter";
}

export function generateSubjectLines(body: string): string[] {
  const trimmed = body.trim();
  if (!trimmed) {
    return [
      "Your Weekly Update Is Here",
      "Don't Miss This Week's Newsletter",
      "A Quick Note Before the Weekend",
      "Here's What's New",
      "This Week, In Brief",
    ];
  }

  const keywords = extractKeywords(trimmed, 5);
  const k = (i: number) => keywords[i % keywords.length] ?? "This Week";
  const fragment = firstFragment(trimmed);

  return [
    `${k(0)}: What You Need to Know This Week`,
    `The Truth About ${k(1)}`,
    fragment,
    `5 Things About ${k(2)} You Didn't Expect`,
    `Inside This Week's Newsletter: ${k(3)}`,
  ];
}

function stripFillerWords(text: string): string {
  return text
    .replace(/\b(very|really|just|actually|basically|quite|simply)\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function addHook(text: string): string {
  const hooks = [
    "Here's the thing: ",
    "Picture this: ",
    "Let's be honest — ",
  ];
  const hook = hooks[text.length % hooks.length];
  return hook + text.charAt(0).toLowerCase() + text.slice(1);
}

function formalize(text: string): string {
  return text
    .replace(/\bcan't\b/gi, "cannot")
    .replace(/\bdon't\b/gi, "do not")
    .replace(/\bwon't\b/gi, "will not")
    .replace(/\bit's\b/gi, "it is")
    .replace(/\bwe're\b/gi, "we are")
    .replace(/\byou're\b/gi, "you are")
    .replace(/\bgonna\b/gi, "going to")
    .replace(/\bkinda\b/gi, "somewhat");
}

export function generateRewrites(selectedText: string): string[] {
  const trimmed = selectedText.trim();
  if (!trimmed) return [];

  return [
    stripFillerWords(trimmed),
    addHook(trimmed),
    formalize(trimmed),
  ];
}
