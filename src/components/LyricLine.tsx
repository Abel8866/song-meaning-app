import type { Lyric } from "@/types/song";

type LyricLineProps = {
  line: Lyric;
  number: number;
};

export function LyricLine({ line, number }: LyricLineProps) {
  return (
    <li className="grid gap-3 border-b border-white/10 py-5 last:border-b-0 sm:grid-cols-[3rem_minmax(0,1fr)]">
      <span className="font-mono text-sm text-indigo-300" aria-hidden="true">
        {String(number).padStart(2, "0")}
      </span>
      <div className="space-y-2">
        <p className="text-lg font-medium text-white">{line.text}</p>
        <p className="text-sm leading-6 text-slate-400">{line.meaning}</p>
      </div>
    </li>
  );
}
