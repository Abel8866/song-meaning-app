"use client";

import { useEffect, useMemo, useState } from "react";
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

  for (let i = 0; i < song.lines.length; i++) {
    if (currentMs >= song.lines[i].startMs) {
      activeIndex = i;
    }
  }

  return activeIndex;
}

export function SongPlayer({ song }: SongPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentMs, setCurrentMs] = useState(0);

  const activeLineIndex = useMemo(
    () => getActiveLineIndex(song, currentMs),
    [song, currentMs]
  );

  useEffect(() => {
    if (!isPlaying) return;

    const intervalId = window.setInterval(() => {
      setCurrentMs((current) => {
        const next = current + 500;

        if (next >= song.durationMs) {
          setIsPlaying(false);
          return song.durationMs;
        }

        return next;
      });
    }, 500);

    return () => window.clearInterval(intervalId);
  }, [isPlaying, song.durationMs]);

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

  return (
    <div className="mx-auto max-w-3xl">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <p className="text-sm font-medium text-blue-600">SongMeaning</p>

        <div className="mt-3">
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            {song.title}
          </h1>
          <p className="mt-1 text-slate-600">{song.artist}</p>
        </div>

        <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm leading-6 text-slate-700">
          {song.summary}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handlePlayPause}
            className="rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            {isPlaying ? "Pause" : currentMs >= song.durationMs ? "Play again" : "Play"}
          </button>

          <button
            type="button"
            onClick={handleRestart}
            className="rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            Restart
          </button>

          <p className="text-sm font-medium text-slate-600">
            {formatTime(currentMs)} / {formatTime(song.durationMs)}
          </p>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-blue-600 transition-all"
            style={{
              width: `${(currentMs / song.durationMs) * 100}%`,
            }}
          />
        </div>
      </section>

      <section className="mt-6 space-y-4">
        {song.lines.map((line, index) => (
          <LyricLine
            key={`${line.startMs}-${line.text}`}
            line={line}
            isActive={index === activeLineIndex}
          />
        ))}
      </section>
    </div>
  );
}