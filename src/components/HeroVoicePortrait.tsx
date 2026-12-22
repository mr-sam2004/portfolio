import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionValue } from 'framer-motion';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { TiltStage } from './motion/TiltStage';

interface Cue {
  start: number;
  end: number;
  text: string;
}

// Exact millisecond-synced captions matching /intro.mp3 (en-IN-PrabhatNeural)
const INTRO_CUES: Cue[] = [
  {
    start: 0.1,
    end: 7.39,
    text: "Hey! I'm Sam Prakash — a software engineer at Telliant Systems, here in Chennai.",
  },
  {
    start: 7.39,
    end: 18.87,
    text: 'I started out as a six-month intern, loved the work, and moved into a full-time role building apps with .NET, React, SQL Server, and Azure.',
  },
  {
    start: 18.87,
    end: 26.74,
    text: "You'll also find real projects I've built — like CogniCare+, TherapyKids+, and SmartCare+.",
  },
  {
    start: 26.74,
    end: 35.78,
    text: "Outside of code, I've been a Smart India Hackathon top-five finalist twice, and played state-level football for Tamil Nadu.",
  },
  {
    start: 35.78,
    end: 42.3,
    text: 'Go ahead and check out my work, grab my resume, or drop me a quick message!',
  },
];

function formatTime(sec: number) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

interface HeroVoicePortraitProps {
  portraitScale: MotionValue<number>;
}

/**
 * Seamless Obsidian Editorial Hero Portrait with real neural voice playback
 * (/intro.mp3 generated with en-IN-PrabhatNeural), synced captions,
 * reactive vermilion rim light, and live equalizer bars.
 * Controls sit outside TiltStage's preserve-3d layer for 100% reliable pointer hits.
 */
export function HeroVoicePortrait({ portraitScale }: HeroVoicePortraitProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(42.2);
  const [hasStarted, setHasStarted] = useState(false);

  const activeCue =
    INTRO_CUES.find((c) => currentTime >= c.start && currentTime < c.end) ||
    (hasStarted ? INTRO_CUES[INTRO_CUES.length - 1] : null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => setCurrentTime(audio.currentTime);
    const onMeta = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        setDuration(audio.duration);
      }
    };
    const onPlay = () => {
      setPlaying(true);
      setHasStarted(true);
    };
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      setPlaying(false);
      setCurrentTime(0);
    };

    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
      audio.pause();
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try {
        await audio.play();
      } catch {
        setPlaying(false);
      }
    } else {
      audio.pause();
    }
  };

  const replay = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    try {
      await audio.play();
    } catch {
      setPlaying(false);
    }
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="relative mx-auto w-full max-w-[330px] sm:max-w-[360px] lg:ml-auto lg:mr-0 lg:max-w-[400px]">
      <audio ref={audioRef} src="/intro.mp3" preload="metadata" />

      {/* Living animated studio rim light reactive to voice playback */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 18, -10, 0],
          y: [0, -24, 14, 0],
          scale: playing ? [1.05, 1.24, 1.02, 1.18, 1.05] : [1, 1.12, 0.96, 1],
          opacity: playing ? [0.16, 0.28, 0.14, 0.24, 0.16] : [0.09, 0.15, 0.08, 0.09],
        }}
        transition={{ duration: playing ? 2.8 : 11, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-6 top-1/4 h-72 w-72 rounded-full bg-[#ff4d1c] blur-[95px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, -14, 12, 0],
          y: [0, 18, -14, 0],
          opacity: playing ? [0.07, 0.12, 0.06, 0.07] : [0.04, 0.08, 0.04, 0.04],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-8 bottom-12 h-60 w-60 rounded-full bg-[#ebe9e1] blur-[90px]"
      />

      {/* Portrait container: 3D tilt only on visual image, flat z-30 layer for controls */}
      <div className="relative aspect-[3/4] w-full">
        <TiltStage maxTilt={4.5} className="h-full w-full">
          <div
            className={`relative h-full w-full overflow-hidden rounded-2xl bg-[#0b0b0c] transition-shadow duration-500 ${
              playing
                ? 'ring-1 ring-[#ff4d1c]/45 shadow-[0_30px_90px_-30px_rgba(255,77,28,0.35)]'
                : ''
            }`}
          >
            {PROFILE.heroVideoUrl ? (
              <video
                src={PROFILE.heroVideoUrl}
                poster="/photo.jpg"
                autoPlay
                loop
                muted
                playsInline
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <motion.div
                style={{ scale: portraitScale }}
                className="h-full w-full will-change-transform"
              >
                <motion.img
                  src="/photo.jpg"
                  alt={PROFILE.fullName}
                  animate={{
                    scale: playing ? [1.01, 1.045, 1.015, 1.038, 1.01] : [1, 1.028, 1],
                  }}
                  transition={{
                    duration: playing ? 4.2 : 10,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="h-full w-full object-cover object-top will-change-transform"
                />
              </motion.div>
            )}

            {/* Seamless obsidian feather masks */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0b0b0c] via-[#0b0b0c]/70 to-transparent" />
            <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b0b0c]/70 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-[#0b0b0c]/75 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#0b0b0c]/60 to-transparent" />
          </div>
        </TiltStage>

        {/* Live synced captions (flat layer above tilt) */}
        <AnimatePresence mode="wait">
          {activeCue && playing && (
            <motion.div
              key={activeCue.start}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28 }}
              className="pointer-events-none absolute bottom-16 left-4 right-4 z-30 rounded-xl border border-[#ebe9e1]/14 bg-[#0b0b0c]/86 px-3.5 py-2.5 backdrop-blur-md"
            >
              <p className="text-xs leading-relaxed text-[#ebe9e1]">{activeCue.text}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Flat z-30 Play / Pause Voice Bar outside 3D tilt for reliable clicks */}
        <div className="absolute bottom-3.5 left-3.5 right-3.5 z-30 flex items-center justify-between gap-2.5 rounded-full border border-[#ebe9e1]/16 bg-[#0f0f11]/90 py-1.5 pl-1.5 pr-3.5 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              data-cursor={playing ? 'PAUSE' : 'PLAY'}
              aria-label={playing ? 'Pause voice intro' : 'Play voice intro'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ebe9e1] text-[#0b0b0c] transition-colors hover:bg-[#ff4d1c]"
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5" />
              )}
            </button>

            <div className="flex flex-col leading-tight">
              <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#ebe9e1]">
                {playing ? 'SPEAKING' : hasStarted ? 'RESUME INTRO' : 'HEAR MY INTRO'}
              </span>
              <span className="font-mono text-[9px] text-[#9a988f]">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasStarted && (
              <button
                type="button"
                onClick={replay}
                aria-label="Replay intro"
                className="flex h-6 w-6 items-center justify-center rounded-full text-[#9a988f] transition-colors hover:text-[#ebe9e1]"
              >
                <RotateCcw className="h-3 w-3" />
              </button>
            )}

            <div className="flex h-4 items-center gap-[2.5px]" aria-hidden="true">
              {[0.4, 0.9, 0.55, 1, 0.65, 0.85].map((h, i) => (
                <motion.span
                  key={i}
                  animate={{
                    height: playing ? [`${h * 5}px`, `${h * 16}px`, `${h * 4}px`] : '3px',
                  }}
                  transition={{
                    duration: 0.42 + i * 0.07,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`w-[2px] rounded-full ${
                    playing ? 'bg-[#ff4d1c]' : 'bg-[#5e5d58]'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-0 left-4 right-4 h-[1.5px] overflow-hidden rounded-full bg-transparent">
            <div
              style={{ width: `${progress}%` }}
              className="h-full bg-[#ff4d1c] transition-[width] duration-150"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
