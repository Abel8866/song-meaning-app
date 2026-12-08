import { SongPlayer } from "@/components/SongPlayer";
import { demoSong } from "@/data/demoSong";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">
      <SongPlayer song={demoSong} />
    </main>
  );
}