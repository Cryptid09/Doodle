import { Camp, type Prop } from '../components/art/Camp';
import { Backpack, JobCamp, StopArt } from '../components/art/StopArt';
import { TransitionLink } from '../components/common/PageTransition';
import { ABOUT, JOBS, KIT, PROFILE, SMALLER, STOPS } from '../data/content';
import { useNarrow } from '../hooks/useNarrow';

const WIDE = '24 -20 1660 870';
const NARROW = '640 130 740 720';

interface HomePageProps {
  night: boolean;
  tentOpen: boolean;
  fed: number;
  sent: boolean;
  line: string;
  onPoint: (prop: Prop | null) => void;
  onUse: (prop: Prop) => void;
}

export function HomePage({ night, tentOpen, fed, sent, line, onPoint, onUse }: HomePageProps) {
  const narrow = useNarrow();

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-copy">
          <h1>{PROFILE.headline}</h1>
          <p>{PROFILE.intro}</p>
          <nav className="hero-links" aria-label="Sections">
            <a className="link" href="#experience">Experience</a>
            <a className="link" href="#work">Field log</a>
            <a className="link" href="#kit">Kit</a>
            <TransitionLink className="link" to="/about">About</TransitionLink>
            <a className="link" href="#contact">Contact</a>
          </nav>
        </div>
        <Camp
          viewBox={narrow ? NARROW : WIDE}
          night={night}
          tentOpen={tentOpen}
          fed={fed}
          sent={sent}
          line={line}
          onPoint={onPoint}
          onUse={onUse}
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
          <p><TransitionLink className="link" to="/about">Read the full lore →</TransitionLink></p>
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
  );
}
