import { PROFILE } from '../../data/content';
import { ContactGuide, NightCamp } from '../art/StopArt';

interface FooterProps {
  copied: 'no' | 'yes' | 'failed';
  onCopyEmail: () => void;
}

export function Footer({ copied, onCopyEmail }: FooterProps) {
  return (
    <footer className="contact" id="contact">
      <div className="contact-row">
        <ContactGuide note={copied === 'yes' ? 'Copied!' : 'Say hi!'} />
        <div className="contact-main">
          <h2>Got a problem in the field?</h2>
          <p className="contact-mail">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          </p>
          <div className="contact-links">
            <button type="button" onClick={onCopyEmail}>
              {copied === 'yes' ? 'Email copied' : copied === 'failed' ? 'Couldn’t copy' : 'Copy email'}
            </button>
            <a className="link" href={PROFILE.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link" href={PROFILE.resume} target="_blank" rel="noreferrer">Resume</a>
          </div>
        </div>
        <div className="contact-spacer" aria-hidden="true" />
      </div>
      <NightCamp />
    </footer>
  );
}
