import type { LyricLine as LyricLineType } from "@/types/song";

type LyricLineProps = {
  line: LyricLineType;
  isActive: boolean;
  timestamp: string;
  onSelect: () => void;
};

export function LyricLine({
  line,
  isActive,
  timestamp,
  onSelect,
}: LyricLineProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-current={isActive ? "true" : undefined}
      className={`group w-full rounded-2xl border p-5 text-left transition-all duration-300 ${
        isActive
          ? "scale-[1.01] border-violet-400 bg-violet-50 shadow-lg shadow-violet-100"
          : "border-transparent bg-transparent opacity-55 hover:border-slate-200 hover:bg-white hover:opacity-100"
      }`}
    >
      <div className="flex items-start gap-4">
        <span
          className={`mt-1 min-w-10 text-xs font-semibold tabular-nums ${
            isActive ? "text-violet-600" : "text-slate-400"
          }`}
        >
          {timestamp}
        </span>

        <div className="min-w-0 flex-1">
          <p
            className={`text-lg font-semibold leading-7 transition-colors sm:text-xl ${
              isActive ? "text-violet-950" : "text-slate-800"
            }`}
          >
            {line.text}
          </p>

          {line.meaning && (
            <div
              className={`grid transition-all duration-300 ${
                isActive
                  ? "mt-3 grid-rows-[1fr] opacity-100"
                  : "mt-0 grid-rows-[0fr] opacity-0 group-hover:mt-3 group-hover:grid-rows-[1fr] group-hover:opacity-100"
              }`}
            >
              <div className="overflow-hidden">
                <p className="border-l-2 border-violet-300 pl-3 text-sm leading-6 text-slate-600">
                  {line.meaning}
                </p>
              </div>
            </div>
          )}

          {isActive && (
            <>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold capitalize text-violet-700 shadow-sm">
                  {line.type}
                </span>

                {line.confidence !== "high" && (
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                    {line.confidence} confidence
                  </span>
                )}
              </div>

              {line.notes.length > 0 && (
                <div className="mt-3 space-y-2">
                  {line.notes.map((note) => (
                    <div
                      key={note.phrase}
                      className="rounded-xl bg-white/80 px-3 py-2 text-sm leading-6 text-slate-600"
                    >
                      <span className="font-semibold text-slate-900">
                        {note.phrase}
                      </span>
                      {" · "}
                      {note.explanation}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </button>
  );
}