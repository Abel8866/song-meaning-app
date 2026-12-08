import type { Song } from "@/types/song";

export const demoSong: Song = {
  title: "Midnight Signs",
  artist: "Demo Artist",
  summary:
    "The singer feels lonely and confused. They are looking for hope after a painful relationship.",
  durationMs: 42000,
  lines: [
    {
      startMs: 0,
      text: "I walk alone under the city lights",
      meaning: "The singer feels lonely while moving through the city.",
      type: "literal",
      confidence: "high",
      notes: [],
    },
    {
      startMs: 5000,
      text: "With shadows dancing in my mind",
      meaning: "They have dark or worrying thoughts.",
      type: "metaphor",
      confidence: "high",
      notes: [
        {
          phrase: "shadows dancing in my mind",
          explanation: "Sad or worrying thoughts that keep moving around.",
        },
      ],
    },
    {
      startMs: 10000,
      text: "Your voice still echoes down the hall",
      meaning: "They still remember the other person's voice clearly.",
      type: "metaphor",
      confidence: "high",
      notes: [
        {
          phrase: "echoes",
          explanation: "A memory that keeps coming back.",
        },
      ],
    },
    {
      startMs: 15000,
      text: "But I can't find you there at all",
      meaning: "The person they miss is gone.",
      type: "literal",
      confidence: "high",
      notes: [],
    },
    {
      startMs: 20000,
      text: "I'm chasing midnight signs",
      meaning: "They are looking for hope or answers during a dark time.",
      type: "metaphor",
      confidence: "high",
      notes: [
        {
          phrase: "midnight signs",
          explanation: "Small hints of hope during a sad or confusing time.",
        },
      ],
    },
    {
      startMs: 25000,
      text: "Trying to read between the lines",
      meaning: "They are trying to understand hidden meaning.",
      type: "idiom",
      confidence: "high",
      notes: [
        {
          phrase: "read between the lines",
          explanation: "To understand a meaning that is not said directly.",
        },
      ],
    },
    {
      startMs: 30000,
      text: "Maybe tomorrow I'll be fine",
      meaning: "They hope they will feel better soon.",
      type: "literal",
      confidence: "high",
      notes: [],
    },
    {
      startMs: 35000,
      text: "But tonight I'm still looking for a sign",
      meaning: "Right now, they still need hope or direction.",
      type: "literal",
      confidence: "high",
      notes: [],
    },
  ],
};
