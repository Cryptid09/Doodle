import { useEffect, useRef, useState } from 'react';
import { Camp, type Prop } from './art/Camp';
import { Backpack, JobCamp, NightCamp, StopArt } from './art/StopArt';
import { ABOUT, JOBS, KIT, PROFILE, SMALLER, STOPS } from './content';
import { startBoil } from './lib/boil';

const LINES: Record<Prop, string> = {
  akshat: 'Hi, that’s me.',
  work: 'See my work',
  kit: 'See my tools',
  about: 'Read about me',
  fire: 'Throw a log on',
  radio: 'Copy my email',
  lantern: 'Try the light',
  tent: 'Don’t open that',
};

const WIDE = '24 -20 1660 870';
const NARROW = '640 130 740 720';

function useClock() {
  const read = () =>
    new Intl.DateTimeFormat('en-US', { timeZone: PROFILE.timeZone, hour: 'numeric', minute: '2-digit' }).format(new Date());
  const [time, setTime] = useState(read);
  useEffect(() => {
    const id = window.setInterval(() => setTime(read()), 10_000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

/** Phones, upright or on their side. Matches the media queries in index.scss. */
const PHONE = '(max-width: 760px), (max-height: 500px) and (orientation: landscape)';

function useNarrow() {
  const [narrow, setNarrow] = useState(() => window.matchMedia(PHONE).matches);
  useEffect(() => {
    const query = window.matchMedia(PHONE);
    const update = () => setNarrow(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return narrow;
}

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const saidTimer = useRef(0);
  const [night, setNight] = useState(() => document.documentElement.dataset.light === 'night');
  const [tentOpen, setTentOpen] = useState(false);
  const [fed, setFed] = useState(0);
  const [copied, setCopied] = useState<'no' | 'yes' | 'failed'>('no');
  const [pointed, setPointed] = useState<Prop | null>(null);
  const [said, setSaid] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const time = useClock();
  const narrow = useNarrow();

  // Opening the tent and changing the light swap paths, so the wobble restarts.
  useEffect(() => startBoil(root.current!), [night, tentOpen, fed]);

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

  // The phone menu closes on Escape or a tap anywhere else.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setMenu(false);
      bar.current?.querySelector<HTMLElement>('.bar-menu')?.focus();
    };
    const onTap = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setMenu(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onTap);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onTap);
    };
  }, [menu]);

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
    if (prop === 'work' || prop === 'kit' || prop === 'about') goTo(prop);
    if (prop === 'akshat') goTo('about');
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
    <div ref={root}>
      <header className="bar" ref={bar}>
        <a className="bar-name" href="#top">{PROFILE.name}</a>
        <p className="bar-place">{PROFILE.place}, {time}</p>
        <nav aria-label="Main">
          <button type="button" className="bar-menu" aria-expanded={menu} aria-controls="bar-links" onClick={() => setMenu(!menu)}>
            {menu ? 'Close' : 'Menu'}
          </button>
          <div className={`bar-links ${menu ? 'is-open' : ''}`} id="bar-links" onClick={() => setMenu(false)}>
            <a href="#experience">Experience</a>
            <a href="#work">Field log</a>
            <a href="#kit">Kit</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="bar-resume" href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <h1>{PROFILE.headline}</h1>
            <p>{PROFILE.intro}</p>
          </div>
          <Camp
            viewBox={narrow ? NARROW : WIDE}
            night={night}
            tentOpen={tentOpen}
            fed={fed}
            sent={copied === 'yes'}
            line={line}
            onPoint={setPointed}
            onUse={use}
          />
        </section>

        <section className="experience" id="experience">
          <h2>Where I’ve camped</h2>
          <ol className="jobs">
            {JOBS.map((job) => (
              <li className="job" key={job.place}>
                <p className="job-dates">{job.dates}</p>
                <div className="job-marker"><JobCamp current={job.current} /></div>
                <div className="job-copy">
                  <h3>{job.place}</h3>
                  <p className="job-title">{job.title}</p>
                  {job.points.map((point) => <p key={point}>{point}</p>)}
                  {job.stack && <p className="stop-stack">{job.stack}</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="log" id="work">
          <h2>Field log</h2>
          <ol className="stops">
            {STOPS.map((stop) => (
              <li className="stop" key={stop.title}>
                <svg className="trail" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 0C0 55 100 45 100 100" />
                </svg>
                <div className="stop-picture"><StopArt kind={stop.art} /></div>
                <div className="stop-copy">
                  <h3>{stop.title}</h3>
                  <p className="stop-context">{stop.context}</p>
                  <p>{stop.body}</p>
                  {stop.fact && (
                    <p className="stop-fact"><strong>{stop.fact.figure}</strong> {stop.fact.label}</p>
                  )}
                  <p className="stop-stack">{stop.stack}</p>
                  {stop.link && <a className="link" href={stop.link.href} target="_blank" rel="noreferrer">{stop.link.label}</a>}
                </div>
              </li>
            ))}
          </ol>

          <h3 className="smaller-title">Shorter trips</h3>
          <ul className="smaller">
            {SMALLER.map((project) => (
              <li key={project.title}>
                <a className="link" href={project.href} target="_blank" rel="noreferrer">{project.title}</a>
                <p>{project.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="kit" id="kit">
          <Backpack />
          <div>
            <h2>What’s in the pack</h2>
            <dl>
              {KIT.map((group) => (
                <div key={group.label}>
                  <dt>{group.label}</dt>
                  <dd>{group.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-copy">
            <h2>Back at base</h2>
            {ABOUT.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <div className="about-hacks">
            <h3>Hackathons and competitions</h3>
            <ul>
              {ABOUT.hackathons.map((hack) => (
                <li key={hack.name}>
                  <span className="hack-when">{hack.when}</span>
                  <span><b>{hack.name}</b><br />{hack.what}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact">
        <h2>Got a problem in the field?</h2>
        <p className="contact-mail"><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></p>
        <div className="contact-links">
          <button type="button" onClick={() => void copyEmail()}>
            {copied === 'yes' ? 'Email copied' : copied === 'failed' ? 'Couldn’t copy' : 'Copy email'}
          </button>
          <a className="link" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="link" href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
        </div>
        <NightCamp />
      </footer>
      <p className="sr-only" role="status">{said}</p>
    </div>
  );
}
