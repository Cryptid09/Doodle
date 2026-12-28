import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import type { Prop } from './components/art/Camp';
import { AmbientAudio } from './components/common/AmbientAudio';
import { Loader } from './components/common/Loader';
import PageTransition from './components/common/PageTransition';
import { usePageTransition } from './hooks/usePageTransition';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { PROFILE } from './data/content';
import { startBoil } from './lib/boil';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';

const LINES: Record<Prop, string> = {
  akshat: 'Meet Lord Akshat',
  work: 'See my work',
  kit: 'See my tools',
  about: 'Read my lore',
  fire: 'Throw a log on',
  radio: 'Copy my email',
  lantern: 'Try the light',
  tent: 'Don’t open that',
};

interface AppShellProps {
  loading: boolean;
}

function AppShell({ loading }: AppShellProps) {
  const root = useRef<HTMLDivElement>(null);
  const saidTimer = useRef(0);
  const { pathname } = useLocation();
  const { transitionTo } = usePageTransition();
  const [night, setNight] = useState(() => document.documentElement.dataset.light === 'night');
  const [tentOpen, setTentOpen] = useState(false);
  const [fed, setFed] = useState(0);
  const [copied, setCopied] = useState<'no' | 'yes' | 'failed'>('no');
  const [pointed, setPointed] = useState<Prop | null>(null);
  const [said, setSaid] = useState<string | null>(null);

  // Restart SVG line wobble whenever scene paths swap or routes change.
  useEffect(() => startBoil(root.current!), [night, tentOpen, fed, pathname]);

  useEffect(() => {
    if (night) document.documentElement.dataset.light = 'night';
    else delete document.documentElement.dataset.light;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', night ? '#0e1a17' : '#e8ede6');
    try {
      localStorage.setItem('camp-light', night ? 'night' : 'day');
    } catch {
      // Storage can be blocked. The light still works for this visit.
    }
  }, [night]);

  const say = (line: string) => {
    window.clearTimeout(saidTimer.current);
    setSaid(line);
    saidTimer.current = window.setTimeout(() => setSaid(null), 2400);
  };

  const copyEmail = async () => {
    let ok = true;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      ok = false;
    }
    setCopied(ok ? 'yes' : 'failed');
    say(ok ? 'Email copied!' : 'Email’s below');
    window.setTimeout(() => setCopied('no'), 2400);
  };

  const goTo = (id: string) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  const use = (prop: Prop) => {
    if (prop === 'work' || prop === 'kit') goTo(prop);
    if (prop === 'akshat' || prop === 'about') transitionTo('/about');
    if (prop === 'radio') void copyEmail();
    if (prop === 'fire') {
      setFed((n) => n + 1);
      say('Nice and warm');
    }
    if (prop === 'lantern') {
      setNight(!night);
      say(night ? 'Good morning' : 'Good night');
    }
    if (prop === 'tent') {
      setTentOpen(!tentOpen);
      say(tentOpen ? 'Thank you' : 'I warned you');
    }
  };

  const line = said ?? (pointed ? LINES[pointed] : 'Have a look around');

  return (
    <div ref={root} className={loading ? 'is-loading' : undefined}>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              night={night}
              tentOpen={tentOpen}
              fed={fed}
              sent={copied === 'yes'}
              line={line}
              onPoint={setPointed}
              onUse={use}
            />
          }
        />
        <Route path="/about" element={<AboutPage copied={copied} onCopyEmail={() => void copyEmail()} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer copied={copied} onCopyEmail={() => void copyEmail()} />
      <p className="sr-only" role="status">{said}</p>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const finishLoading = useCallback(() => setLoading(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <AmbientAudio />
      {loading && <Loader onDone={finishLoading} />}
      <PageTransition
        columnCount={6}
        accentColor="var(--card)"
        bgColor="var(--paper)"
        textColor="var(--ink)"
      >
        <AppShell loading={loading} />
      </PageTransition>
    </MotionConfig>
  );
}
