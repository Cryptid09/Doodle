import { useLocation } from 'react-router-dom';
import { PROFILE } from '../../data/content';
import { useClock } from '../../hooks/useClock';
import { TransitionLink } from '../common/PageTransition';

export function Header() {
  const time = useClock();
  const { pathname } = useLocation();
  const onAbout = pathname === '/about';

  return (
    <header className="bar">
      <TransitionLink className="bar-name" to="/">{PROFILE.name}</TransitionLink>
      <p className="bar-place">{PROFILE.place}, {time}</p>
      <nav aria-label="Main">
        <TransitionLink to="/#experience">Experience</TransitionLink>
        <TransitionLink to="/#work">Field log</TransitionLink>
        <TransitionLink to="/#kit">Kit</TransitionLink>
        <TransitionLink to="/about" className={onAbout ? 'is-active' : undefined}>About</TransitionLink>
        <a href="#contact">Contact</a>
        <a className="bar-resume" href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
      </nav>
    </header>
  );
}
