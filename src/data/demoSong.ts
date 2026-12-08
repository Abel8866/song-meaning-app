import type { Song } from "@/types/song";

export const demoSong: Song = {
  title: "Paper Satellites",
  artist: "June Harbor",
  description:
    "A reflection on holding onto someone's memory while learning to move forward.",
  lyrics: [
    {
      id: "evening-sky",
      text: "I folded up the evening sky",
      meaning:
        "The speaker turns a vast, passing moment into something small enough to keep.",
    },
    {
      id: "wishes-at-sea",
      text: "And sent my wishes out to sea",
      meaning:
        "Sending wishes away suggests accepting that some hopes are beyond their control.",
    },
    {
      id: "lights-before-dawn",
      text: "The lights came back before the dawn",
      meaning:
        "A small return of hope arrives before the speaker feels fully ready for a new beginning.",
    },
  ],
};
