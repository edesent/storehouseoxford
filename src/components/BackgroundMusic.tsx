export default function BackgroundMusic() {
  return (
    <aside
      aria-label="The StoreHouse background music"
      className="fixed bottom-4 right-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col gap-2 rounded-xl border border-white/15 bg-navy/95 p-3 shadow-2xl backdrop-blur"
    >
      <p className="px-1 text-xs font-semibold uppercase tracking-[0.18em] text-gold">
        The StoreHouse · Background music
      </p>
      <audio
        controls
        loop
        preload="none"
        className="h-10 w-[min(18rem,calc(100vw-4rem))]"
      >
        <source
          src="https://www.dropbox.com/scl/fi/skw6saf9rql5mlz7ie41s/storehouse-background-music.wav?rlkey=4si38d2n8wg2o1p9bz7r1769y&raw=1"
          type="audio/wav"
        />
        Your browser does not support audio playback.
      </audio>
    </aside>
  );
}
