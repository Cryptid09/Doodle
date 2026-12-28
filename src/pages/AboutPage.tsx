import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { TransitionLink } from '../components/common/PageTransition';
import coupleHeadphones from '../assets/about/couple-headphones.jpg';
import coupleShoulder from '../assets/about/couple-shoulder.jpg';
import coupleWalk from '../assets/about/couple-walk.jpg';
import devCoffee from '../assets/about/dev-coffee.jpg';
import headphonesChill from '../assets/about/headphones-chill.jpg';
import studyGrind from '../assets/about/study-grind.jpg';
import { ABOUT, ABOUT_PAGE, PROFILE } from '../data/content';

interface AboutPageProps {
  copied: 'no' | 'yes' | 'failed';
  onCopyEmail: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const STORY_PANELS = [
  {
    step: '01',
    title: 'Forever era',
    caption: 'Quiet comfort after a wild day',
    src: coupleShoulder,
    alt: 'Ink sketch of a couple sitting together with her head on his shoulder',
    className: 'panel-shoulder',
  },
  {
    step: '02',
    title: 'Shared playlist',
    caption: 'Good banter & late-night talks',
    src: coupleHeadphones,
    alt: 'Ink sketch of a couple wearing headphones talking by a railing',
    className: 'panel-talk',
  },
  {
    step: '03',
    title: 'Walking home',
    caption: 'Matching jackets, 4 kids pending',
    src: coupleWalk,
    alt: 'Ink sketch of a couple walking arm in arm in winter jackets',
    className: 'panel-walk',
  },
];

export function AboutPage({ copied, onCopyEmail }: AboutPageProps) {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroArtY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const heroArtRotate = useTransform(scrollYProgress, [0, 1], [0, -2.5]);

  const { romance, education, work } = ABOUT_PAGE;

  return (
    <main className="about-page">
      {/* Asymmetric editorial opener — pure ink blended right onto paper */}
      <section className="lore-opener" ref={heroRef}>
        <motion.div
          className="lore-opener-copy"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <TransitionLink className="lore-back link" to="/">← Back to base camp</TransitionLink>
          <p className="lore-eyebrow">{ABOUT_PAGE.badge}</p>
          <h1>{ABOUT_PAGE.name}.</h1>
          <p className="lore-intro">{ABOUT_PAGE.intro}</p>
          <div className="lore-actions">
            <a className="lore-btn" href="#mrs-mishra">Skip to bride lore ↓</a>
            <a className="link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
          </div>
        </motion.div>

        <motion.figure
          className="ink-float lore-hero-art"
          style={{ y: heroArtY, rotate: heroArtRotate }}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
        >
          <img
            className="paper-ink"
            src={devCoffee}
            alt="Minimalist blue and black ink sketch of Akshat coding on a laptop with steaming coffee"
          />
          <figcaption>shipping at 2 AM, iced coffee mandatory</figcaption>
        </motion.figure>
      </section>

      {/* Hairline-ruled metadata ledger */}
      <motion.section
        className="lore-vitals"
        aria-label="Character stats"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <dl>
          {ABOUT_PAGE.vitals.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </motion.section>

      {/* Single-column magazine essay with natural floated margin sketch */}
      <article className="lore-essay">
        <motion.section
          className="essay-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <figure className="ink-float essay-margin-art">
            <img
              className="paper-ink"
              src={studyGrind}
              alt="Ink sketch of studying with a book balanced on head, laptop and coffee"
            />
            <figcaption>lectures, chai &amp; pure delusion</figcaption>
          </figure>

          <p className="lore-eyebrow">01 · Origin &amp; education</p>
          <h2>{education.heading}</h2>
          <p className="essay-lead">
            <strong>{education.degree}</strong> — {education.school} ({education.dates})
          </p>
          <p>{education.note}</p>
          <p>{education.club}</p>
        </motion.section>

        <motion.section
          className="essay-block"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="lore-eyebrow">02 · The work</p>
          <h2>{work.heading}</h2>
          {work.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </motion.section>

        <motion.section
          className="essay-ledger"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <h3>Hackathon trail</h3>
          <ul>
            {ABOUT.hackathons.map((hack) => (
              <li key={hack.name}>
                <span className="ledger-year">{hack.when}</span>
                <span className="ledger-name">{hack.name}</span>
                <span className="ledger-note">{hack.what}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </article>

      {/* Horizon band — character perched directly on the baseline rule */}
      <motion.section
        className="lore-horizon"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <div className="horizon-row">
          <figure className="ink-float horizon-art">
            <img
              className="paper-ink"
              src={headphonesChill}
              alt="Ink sketch of sitting on a ledge wearing headphones and sipping a drink"
            />
          </figure>
          <div className="horizon-copy">
            <p className="lore-eyebrow">03 · Off the clock</p>
            <h2>{work.likesLabel}</h2>
            <p className="horizon-line">
              {work.likes.join(' · ')}
            </p>
          </div>
        </div>
        <hr className="horizon-rule" aria-hidden="true" />
      </motion.section>

      {/* The Mrs. Mishra chapter — 3-panel open comic baseline + 2-col spread */}
      <section className="mrs-chapter" id="mrs-mishra">
        <motion.header
          className="mrs-opener"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <p className="lore-eyebrow is-ember">{romance.badge}</p>
          <h2>{romance.heading}</h2>
          <p className="lore-intro">{romance.intro}</p>
        </motion.header>

        {/* Unboxed horizontal sketchbook story strip sharing one ground line */}
        <div className="story-strip">
          {STORY_PANELS.map((panel, index) => (
            <motion.figure
              key={panel.step}
              className={`ink-float story-panel ${panel.className}`}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: EASE }}
            >
              <div className="story-img-wrap">
                <img className="paper-ink" src={panel.src} alt={panel.alt} />
              </div>
              <figcaption>
                <span className="story-step">{panel.step}</span>
                <strong>{panel.title}</strong>
                <span>{panel.caption}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Clean editorial 2-column closing spread */}
        <motion.div
          className="mrs-spread"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <div className="mrs-specs">
            <h3>{romance.specTitle}</h3>
            <dl className="spec-list">
              {romance.specs.map((spec) => (
                <div key={spec.label}>
                  <dt>{spec.label}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mrs-endgame">
            <h3>{romance.endgameTitle}</h3>
            <p className="mrs-vision">{romance.visionBody}</p>
            <p className="endgame-stat">
              <strong>{romance.endgameFigure}</strong> {romance.endgameLabel}
            </p>
            <p>{romance.endgameBody}</p>
            <div className="lore-actions">
              <button type="button" className="lore-btn" onClick={onCopyEmail}>
                {copied === 'yes' ? 'Email copied (shoot your shot)' : copied === 'failed' ? 'Email’s below ↓' : 'Copy email (jk... unless?)'}
              </button>
              <TransitionLink className="link" to="/">← Back to camp</TransitionLink>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
