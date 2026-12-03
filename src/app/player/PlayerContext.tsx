import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Release, Track } from "@/data/releases";

/** One playable item: a single track of a release. */
export interface QueueItem {
  release: Release;
  track: Track;
  trackIndex: number;
}

interface PlayerState {
  current: QueueItem | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  /** Start a release from its first track, or toggle play/pause if it is already loaded. */
  playRelease: (release: Release) => void;
  toggle: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  setVolume: (v: number) => void;
  isCurrentRelease: (release: Release) => boolean;
}

const PlayerContext = createContext<PlayerState | null>(null);

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return ctx;
}

/**
 * Holds a single <audio> element for the whole site, so playback keeps going
 * when the visitor moves between pages. Every track of every release is
 * flattened into one queue in page order: a multi-track release plays through,
 * then the next release with audio starts.
 */
export function PlayerProvider({ releases, children }: { releases: Release[]; children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const queue = useMemo<QueueItem[]>(
    () =>
      releases.flatMap((release) =>
        (release.tracks ?? []).map((track, trackIndex) => ({ release, track, trackIndex })),
      ),
    [releases],
  );

  const [index, setIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolumeState] = useState(0.8);

  const current = index === null ? null : queue[index] ?? null;

  // Load a new source whenever the queue position changes, then play.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !current) return;
    audio.src = current.track.src;
    setCurrentTime(0);
    setDuration(0);
    audio.play().catch(() => setIsPlaying(false));
  }, [current]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const playIndex = useCallback(
    (i: number) => {
      const audio = audioRef.current;
      if (i === index && audio) {
        // Same item (e.g. a one-track queue): restart instead of reloading.
        audio.currentTime = 0;
        audio.play().catch(() => setIsPlaying(false));
        return;
      }
      setIndex(i);
      setIsPlaying(true);
    },
    [index],
  );

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || index === null) return;
    if (audio.paused) audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  }, [index]);

  const isCurrentRelease = useCallback(
    (release: Release) => current?.release.id === release.id,
    [current],
  );

  const playRelease = useCallback(
    (release: Release) => {
      if (isCurrentRelease(release)) return toggle();
      const i = queue.findIndex((q) => q.release.id === release.id);
      if (i >= 0) playIndex(i);
    },
    [queue, isCurrentRelease, toggle, playIndex],
  );

  const next = useCallback(() => {
    if (!queue.length) return;
    playIndex(index === null ? 0 : (index + 1) % queue.length);
  }, [index, queue.length, playIndex]);

  const prev = useCallback(() => {
    const audio = audioRef.current;
    if (!queue.length) return;
    // Like most players: restart the track first, go back only near the start.
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }
    playIndex(index === null ? 0 : (index - 1 + queue.length) % queue.length);
  }, [index, queue.length, playIndex]);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(seconds)) audio.currentTime = seconds;
  }, []);

  // Lock-screen / headphone / keyboard media keys.
  useEffect(() => {
    if (!("mediaSession" in navigator) || !current) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: current.track.title,
      artist: current.release.artist,
      album: current.release.album,
      artwork: [{ src: current.release.image, sizes: "1600x1600" }],
    });
    navigator.mediaSession.setActionHandler("play", toggle);
    navigator.mediaSession.setActionHandler("pause", toggle);
    navigator.mediaSession.setActionHandler("nexttrack", next);
    navigator.mediaSession.setActionHandler("previoustrack", prev);
    navigator.mediaSession.setActionHandler("seekto", (d) => d.seekTime != null && seek(d.seekTime));
  }, [current, toggle, next, prev, seek]);

  const value: PlayerState = {
    current,
    isPlaying,
    currentTime,
    duration,
    volume,
    playRelease,
    toggle,
    next,
    prev,
    seek,
    setVolume: setVolumeState,
    isCurrentRelease,
  };

  return (
    <PlayerContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={next}
        onError={() => setIsPlaying(false)}
      />
    </PlayerContext.Provider>
  );
}
