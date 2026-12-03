import { ExternalLink } from "lucide-react";
import type { Release } from "@/data/releases";
import { usePlayer } from "@/app/player/PlayerContext";
import { EqBars, PauseIcon, PlayIcon } from "@/app/player/icons";

export function AlbumCard({ release }: { release: Release }) {
  const { image, artist, album, year, link, tracks } = release;
  const { playRelease, isCurrentRelease, isPlaying, currentTime, duration } = usePlayer();

  const playable = !!tracks?.length;
  const active = playable && isCurrentRelease(release);
  const playingNow = active && isPlaying;
  const pct = active && duration ? (currentTime / duration) * 100 : 0;

  const cover = <img src={image} alt={playable ? "" : `${album} by ${artist}`} className="w-full h-full object-cover" />;

  return (
    <div className="flex flex-col">
      {playable ? (
        <button
          type="button"
          onClick={() => playRelease(release)}
          aria-label={`${playingNow ? "Pause" : "Play"} ${album} by ${artist}`}
          className="album-cover group relative aspect-square overflow-hidden bg-neutral-900 block w-full cursor-pointer"
        >
          {cover}

          {/* Overlay + big play bubble: on hover (desktop), always on the active cover. */}
          <span
            className={`album-overlay absolute inset-0 flex items-center justify-center bg-black/45 transition-opacity duration-200 ${
              active ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
            }`}
          >
            <span className="w-28 h-28 rounded-full bg-white text-neutral-900 flex items-center justify-center shadow-[0_6px_24px_rgba(0,0,0,0.35)] transition-transform duration-200 group-hover:scale-105">
              {playingNow ? <PauseIcon size={40} /> : <PlayIcon size={40} className="ml-1" />}
            </span>
          </span>

          {/* Progress line along the bottom edge of the art. */}
          {active && (
            <span className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
              <span className="block h-full bg-[var(--player-accent)]" style={{ width: `${pct}%` }} />
            </span>
          )}
        </button>
      ) : (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="aspect-square overflow-hidden bg-neutral-900 block group"
        >
          <img
            src={image}
            alt={`${album} by ${artist}`}
            className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-70"
          />
        </a>
      )}

      {/* Album Info */}
      <div className="mt-4 flex justify-between gap-3">
        <div className="space-y-1">
          <p className="text-sm text-white">{artist}</p>
          {playable ? (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-gray-300 hover:text-white inline-flex items-center gap-1.5"
            >
              {album}
              <ExternalLink size={12} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : (
            <p className="text-sm text-gray-300">{album}</p>
          )}
          <p className="text-sm text-gray-300">{year}</p>
        </div>
        {active && (
          <span className="mt-1" title={playingNow ? "Now playing" : "Paused"}>
            <EqBars playing={playingNow} />
          </span>
        )}
      </div>
    </div>
  );
}
