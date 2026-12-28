import { useEffect, useRef, useState } from 'react';
import trackUrl from '../../assets/broke-joke.mp3';

export function AmbientAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const userPausedRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [waitingForGesture, setWaitingForGesture] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;
    let active = true;

    const cleanupUnlock = () => {
      window.removeEventListener('pointerdown', unlock, true);
      window.removeEventListener('keydown', unlock, true);
    };

    const tryPlay = () => {
      if (userPausedRef.current) return;
      const promise = audio.play();
      if (promise === undefined) return;
      promise
        .then(() => {
          if (!active) return;
          setPlaying(true);
          setWaitingForGesture(false);
          cleanupUnlock();
        })
        .catch(() => {
          if (!active) return;
          setPlaying(false);
          setWaitingForGesture(true);
        });
    };

    const unlock = (event: Event) => {
      if (userPausedRef.current) return;
      // Let the toggle button handle its own click without double-triggering.
      const target = event.target as HTMLElement | null;
      if (target?.closest('.audio-toggle')) return;
      tryPlay();
    };

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    window.addEventListener('pointerdown', unlock, true);
    window.addEventListener('keydown', unlock, true);

    // Attempt autoplay right when the portfolio starts.
    tryPlay();

    return () => {
      active = false;
      cleanupUnlock();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.pause();
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      audio
        .play()
        .then(() => {
          setPlaying(true);
          setWaitingForGesture(false);
        })
        .catch(() => {
          setPlaying(false);
        });
    } else {
      userPausedRef.current = true;
      audio.pause();
      setPlaying(false);
      setWaitingForGesture(false);
    }
  };

  const label = playing ? 'Mute music' : 'Play music';

  return (
    <>
      <audio ref={audioRef} src={trackUrl} loop preload="auto" playsInline />
      <button
        type="button"
        className={`audio-toggle${playing ? ' is-playing' : ''}${waitingForGesture ? ' is-waiting' : ''}`}
        onClick={toggle}
        aria-label={label}
        aria-pressed={playing}
        title={label}
      >
        <svg className="audio-icon" viewBox="0 0 24 24" aria-hidden="true">
          <path
            d="M4 9.5H7.8L12.6 5.5V18.5L7.8 14.5H4Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          {playing ? (
            <>
              <path className="wave w1" d="M16 9.5C17 10.6 17 13.4 16 14.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path className="wave w2" d="M19 7C21.2 9.6 21.2 14.4 19 17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </>
          ) : (
            <path d="M16 9.5L21 14.5M21 9.5L16 14.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          )}
        </svg>
        <span className="audio-text">{playing ? 'Sound' : waitingForGesture ? 'Tap for sound' : 'Muted'}</span>
      </button>
    </>
  );
}
