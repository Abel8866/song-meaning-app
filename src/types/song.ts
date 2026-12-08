export type LyricType = "literal" | "idiom" | "slang" | "metaphor" | "reference";

export type Confidence = "high" | "medium" | "low";

export type LyricNote = {
  phrase: string;
  explanation: string;
};

export type LyricLine = {
  startMs: number;
  text: string;
  meaning: string | null;
  type: LyricType;
  confidence: Confidence;
  notes: LyricNote[];
};

export type Song = {
  title: string;
  artist: string;
  summary: string;
  durationMs: number;
  lines: LyricLine[];
};