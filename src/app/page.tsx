import { SongPlayer } from "@/components/SongPlayer";
import { demoSong } from "@/data/demoSong";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-12 text-slate-100 sm:px-6">
      <SongPlayer song={demoSong} />
    </main>
  );
}
