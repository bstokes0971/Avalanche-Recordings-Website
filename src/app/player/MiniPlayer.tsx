import type { CSSProperties } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { usePlayer } from "./PlayerContext";
import { NextIcon, PauseIcon, PlayIcon, PrevIcon } from "./icons";

function fmt(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * Bar pinned to the bottom of the window. Hidden until something has been
 * played, then stays across page changes.
 */
export function MiniPlayer() {
  const { current, isPlaying, currentTime, duration, volume, toggle, next, prev, seek, setVolume } = usePlayer();
  if (!current) return null;

  const { release, track } = current;
  const pct = duration ? (currentTime / duration) * 100 : 0;
  const multiTrack = (release.tracks?.length ?? 0) > 1;

  return (
    <>
      {/* Spacer so the fixed bar never covers the footer. */}
      <div className="h-20 md:h-[84px]" aria-hidden="true" />

      <div
        role="region"
        aria-label="Audio player"
        className="fixed inset-x-0 bottom-0 z-50 bg-[#111] border-t border-neutral-700 text-neutral-200"
      >
        {/* Mobile: thin progress line across the top edge. */}
        <div className="md:hidden h-[3px] bg-neutral-700">
          <div className="h-full bg-[var(--player-accent)]" style={{ width: `${pct}%` }} />
        </div>

        <div className="flex items-center gap-4 md:gap-6 h-[77px] md:h-[84px] px-4 md:px-6">
          {/* Now playing */}
          <div className="flex items-center gap-3 min-w-0 flex-1 md:flex-none md:w-[300px]">
            <img src={release.image} alt="" className="w-12 h-12 md:w-[52px] md:h-[52px] object-cover shrink-0" />
            <div className="min-w-0 text-sm leading-snug">
              <p className="text-white truncate">{track.title}</p>
              <p className="text-neutral-400 truncate">
                {release.artist}
                {multiTrack ? ` · ${release.album}` : ""}
              </p>
            </div>
          </div>

          {/* Transport + scrubber */}
          <div className="flex md:flex-1 flex-col items-center gap-0.5">
            <div className="flex items-center gap-1 md:gap-2">
              <button
                onClick={prev}
                aria-label="Previous"
                className="hidden md:flex w-11 h-11 items-center justify-center text-neutral-300 hover:text-white"
              >
                <PrevIcon />
              </button>
              <button
                onClick={toggle}
                aria-label={isPlaying ? "Pause" : "Play"}
                className="w-11 h-11 rounded-full bg-white text-neutral-900 flex items-center justify-center hover:scale-105 transition-transform"
              >
                {isPlaying ? <PauseIcon /> : <PlayIcon className="ml-0.5" />}
              </button>
              <button
                onClick={next}
                aria-label="Next"
                className="flex w-11 h-11 items-center justify-center text-neutral-300 hover:text-white"
              >
                <NextIcon />
              </button>
            </div>
            <div className="hidden md:flex items-center gap-3 w-full max-w-[520px] text-xs text-neutral-400 tabular-nums">
              <span className="w-10 text-right">{fmt(currentTime)}</span>
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={(e) => seek(Number(e.target.value))}
                aria-label="Seek"
                className="player-range flex-1"
                style={{ "--fill": `${pct}%` } as CSSProperties}
              />
              <span className="w-10">{fmt(duration)}</span>
            </div>
          </div>

          {/* Volume (desktop only — phones use hardware buttons) */}
          <div className="hidden md:flex w-[300px] justify-end items-center gap-3">
            <button
              onClick={() => setVolume(volume > 0 ? 0 : 0.8)}
              aria-label={volume > 0 ? "Mute" : "Unmute"}
              className="w-11 h-11 flex items-center justify-center text-neutral-300 hover:text-white"
            >
              {volume > 0 ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Volume"
              className="player-range player-range--volume w-24"
              style={{ "--fill": `${volume * 100}%` } as CSSProperties}
            />
          </div>
        </div>
      </div>
    </>
  );
}
