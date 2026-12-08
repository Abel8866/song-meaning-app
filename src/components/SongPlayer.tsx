import { LyricLine } from "@/components/LyricLine";
import type { Song } from "@/types/song";

type SongPlayerProps = {
  song: Song;
};

export function SongPlayer({ song }: SongPlayerProps) {
  return (
    <article className="w-full max-w-3xl rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl sm:p-10">
      <header className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
          Song spotlight
        </p>
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {song.title}
          </h1>
          <p className="mt-2 text-slate-400">by {song.artist}</p>
        </div>
        <p className="max-w-2xl leading-7 text-slate-300">{song.description}</p>
      </header>

      <section className="mt-8 border-t border-white/10 pt-6">
        <h2 className="text-lg font-semibold text-white">Lyrics &amp; meaning</h2>
        <ol className="mt-2">
          {song.lyrics.map((line, index) => (
            <LyricLine key={line.id} line={line} number={index + 1} />
          ))}
        </ol>
      </section>
    </article>
  );
}
