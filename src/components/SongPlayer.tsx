"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import type { Song } from "@/types/song";
import { LyricLine } from "@/components/LyricLine";

type SongPlayerProps = {
  song: Song;
};

function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function getActiveLineIndex(song: Song, currentMs: number) {
  let activeIndex = 0;

  for (let index = 0; index < song.lines.length; index++) {
    if (currentMs >= song.lines[index].startMs) {
      activeIndex = index;
    } else {
      break;
    }
  }

  return activeIndex;
}

export function SongPlayer({ song }: SongPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMs, setCurrentMs] = useState(0);

  const lyricsContainerRef = useRef<HTMLDivElement>(null);
  const lyricRefs = useRef<Array<HTMLDivElement | null>>([]);

  const activeLineIndex = useMemo(
    () => getActiveLineIndex(song, currentMs),
    [song, currentMs]
  );

  const progressPercentage =
    song.durationMs > 0 ? (currentMs / song.durationMs) * 100 : 0;

  useEffect(() => {
    if (!isPlaying) return;

    const intervalId = window.setInterval(() => {
      setCurrentMs((current) => {
        const next = current + 250;

        if (next >= song.durationMs) {
          setIsPlaying(false);
          return song.durationMs;
        }

        return next;
      });
    }, 250);

    return () => window.clearInterval(intervalId);
  }, [isPlaying, song.durationMs]);

  useEffect(() => {
    const container = lyricsContainerRef.current;
    const activeLyric = lyricRefs.current[activeLineIndex];

    if (!container || !activeLyric) return;

    const targetScrollTop =
      activeLyric.offsetTop -
      container.clientHeight / 2 +
      activeLyric.clientHeight / 2;

    container.scrollTo({
      top: Math.max(0, targetScrollTop),
      behavior: "smooth",
    });
  }, [activeLineIndex]);

  function handlePlayPause() {
    if (currentMs >= song.durationMs) {
      setCurrentMs(0);
      setIsPlaying(true);
      return;
    }

    setIsPlaying((current) => !current);
  }

  function handleRestart() {
    setCurrentMs(0);
    setIsPlaying(false);
  }

  function handleProgressChange(event: ChangeEvent<HTMLInputElement>) {
    setCurrentMs(Number(event.target.value));
  }

  function handleLyricSelect(startMs: number) {
    setCurrentMs(startMs);
  }

  return (
    <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl gap-5 lg:grid-cols-[360px_minmax(0,1fr)]">
      <aside className="rounded-3xl bg-slate-950 p-6 text-white shadow-2xl shadow-slate-300 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)]">
        <div className="flex h-full flex-col">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-violet-300">
              <span className="flex h-7 w-7 items-end justify-center gap-0.5 rounded-lg bg-violet-500 pb-1.5">
                <span className="h-2 w-1 rounded-full bg-white" />
                <span className="h-4 w-1 rounded-full bg-white" />
                <span className="h-3 w-1 rounded-full bg-white" />
              </span>
              SongMeaning
            </div>

            <div className="mt-10 flex aspect-square items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-orange-400 shadow-xl shadow-violet-950/50">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-[12px] border-white/15 bg-slate-950/80 shadow-2xl">
                <div className="h-7 w-7 rounded-full bg-white/80" />
              </div>
            </div>

            <div className="mt-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                Now playing
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight">
                {song.title}
              </h1>

              <p className="mt-1 text-sm text-slate-400">{song.artist}</p>
            </div>

            <div className="mt-6 rounded-2xl bg-white/5 p-4 ring-1 ring-white/10">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Song meaning
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-200">
                {song.summary}
              </p>
            </div>
          </div>

          <div className="mt-8 lg:mt-auto">
            <input
              type="range"
              min={0}
              max={song.durationMs}
              step={100}
              value={currentMs}
              onChange={handleProgressChange}
              aria-label="Song progress"
              className="progress-slider w-full"
              style={{
                background: `linear-gradient(to right, #8b5cf6 ${progressPercentage}%, #334155 ${progressPercentage}%)`,
              }}
            />

            <div className="mt-2 flex justify-between text-xs font-medium tabular-nums text-slate-400">
              <span>{formatTime(currentMs)}</span>
              <span>{formatTime(song.durationMs)}</span>
            </div>

            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={handleRestart}
                aria-label="Restart song"
                className="flex h-11 w-11 items-center justify-center rounded-full text-slate-300 transition hover:bg-white/10 hover:text-white"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4v6h6M5.5 15a7 7 0 1 0 1.6-7.3L4 10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={handlePlayPause}
                aria-label={isPlaying ? "Pause song" : "Play song"}
                className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-slate-950 shadow-xl transition hover:scale-105 hover:bg-violet-100 active:scale-95"
              >
                {isPlaying ? (
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-7 w-7"
                    aria-hidden="true"
                  >
                    <path d="M7 5h4v14H7V5Zm6 0h4v14h-4V5Z" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="ml-1 h-8 w-8"
                    aria-hidden="true"
                  >
                    <path d="m8 5 11 7-11 7V5Z" />
                  </svg>
                )}
              </button>

              <div className="h-11 w-11" aria-hidden="true" />
            </div>
          </div>
        </div>
      </aside>

      <section className="flex min-h-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 lg:h-[calc(100vh-2rem)]">
        <header className="border-b border-slate-100 px-6 py-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
            Follow along
          </p>

          <div className="mt-1 flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-slate-950">
              Lyrics explained
            </h2>

            <p className="hidden text-xs text-slate-400 sm:block">
              Select a line to jump to it
            </p>
          </div>
        </header>

        <div
          ref={lyricsContainerRef}
          className="lyrics-scroll min-h-[550px] flex-1 overflow-y-auto scroll-smooth px-3 py-[35vh] sm:px-6 lg:min-h-0"
        >
          <div className="space-y-3">
            {song.lines.map((line, index) => (
              <div
                key={`${line.startMs}-${line.text}`}
                ref={(element) => {
                  lyricRefs.current[index] = element;
                }}
              >
                <LyricLine
                  line={line}
                  isActive={index === activeLineIndex}
                  timestamp={formatTime(line.startMs)}
                  onSelect={() => handleLyricSelect(line.startMs)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}