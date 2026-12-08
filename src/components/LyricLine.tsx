import type { LyricLine as LyricLineType } from "@/types/song";

type LyricLineProps = {
  line: LyricLineType;
  isActive: boolean;
};

export function LyricLine({ line, isActive }: LyricLineProps) {
  return (
    <div
      className={`rounded-2xl border p-4 transition ${
        isActive
          ? "border-blue-500 bg-blue-50 shadow-sm"
          : "border-slate-200 bg-white"
      }`}
    >
      <p
        className={`text-lg font-semibold ${
          isActive ? "text-blue-700" : "text-slate-900"
        }`}
      >
        {line.text}
      </p>

      {line.meaning && (
        <p className="mt-2 text-sm leading-6 text-slate-700">
          <span className="font-medium text-slate-900">Meaning:</span>{" "}
          {line.meaning}
        </p>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
          {line.type}
        </span>

        {line.confidence !== "high" && (
          <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
            {line.confidence} confidence
          </span>
        )}
      </div>

      {line.notes.length > 0 && (
        <div className="mt-3 space-y-2">
          {line.notes.map((note) => (
            <div
              key={note.phrase}
              className="rounded-xl bg-slate-50 px-3 py-2 text-sm text-slate-700"
            >
              <span className="font-medium text-slate-900">
                {note.phrase}:
              </span>{" "}
              {note.explanation}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}