export type TokenUsage = {
  inputTokens: number;
  outputTokens: number;
};

export type SubjectLinesRequestBody = {
  body: string;
  simulateOutage: boolean;
};

export type ImproveParagraphRequestBody = {
  text: string;
  simulateOutage: boolean;
};

/** Shape of every SSE event this app's mock AI routes emit. */
export type StreamEvent =
  | { type: "chunk"; index: number; text: string }
  | { type: "line-done"; index: number }
  | { type: "done"; usage: TokenUsage }
  | { type: "error"; message: string };
