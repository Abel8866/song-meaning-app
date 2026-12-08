import { SongPlayer } from "@/components/SongPlayer";
import { demoSong } from "@/data/demoSong";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#ede9fe,_#f8fafc_42%,_#f1f5f9)] p-3 sm:p-4">
      <SongPlayer song={demoSong} />
    </main>
  );
}