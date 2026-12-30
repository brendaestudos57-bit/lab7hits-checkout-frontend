export const BEATS = [
  {
    id: "beat-01",
    title: "Shadow Protocol",
    bpm: 142,
    key: "C Minor",
    tag: "Dark Trap",
    basePriceCents: 4900,
  },
  {
    id: "beat-02",
    title: "Neon Catacomb",
    bpm: 136,
    key: "F# Minor",
    tag: "808 Drill",
    basePriceCents: 5900,
  },
  {
    id: "beat-03",
    title: "Midnight Static",
    bpm: 148,
    key: "A Minor",
    tag: "Rage / Synth",
    basePriceCents: 6900,
  },
];

export const LICENSES = [
  {
    id: "mp3",
    name: "MP3 Lease",
    detail: "Uso não comercial até 25k streams · Áudio 320kbps",
    multiplier: 1,
  },
  {
    id: "wav",
    name: "WAV Trackout",
    detail: "WAV + stems · Até 150k streams · Clipe digital",
    multiplier: 2,
  },
  {
    id: "unlimited",
    name: "Unlimited",
    detail: "Streams ilimitados · Distribuição comercial ampla",
    multiplier: 4,
  },
];

export function formatBRL(cents) {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}