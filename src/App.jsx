import { lazy, Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MotionConfig, motion, useScroll } from 'motion/react';
import Hero, { Magnetic, Safe3D, webgl } from './components/Hero';
import Projects from './components/Projects';
import SkillSphere from './components/SkillSphere';
import { achievements, education, experience, palettes, profile, skills, steps } from './data';
import { setAccent, toggleMotion, toggleTheme } from './store';

const Background = lazy(() => import('./components/Scenes').then((m) => ({ default: m.Background })));

function Nav() {
  const dispatch = useDispatch();
  const { theme, accent, motion: active } = useSelector((s) => s.ui);
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="brand" href="#top">{profile.name}</a>
        <nav aria-label="Main">
          <a href="#experience">Experience</a>
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="toggles">
          <div className="swatches" role="group" aria-label="Colour theme">
            {Object.entries(palettes).map(([key, p]) => (
              <button
                key={key}
                type="button"
                style={{ '--swatch': p[theme][0] }}
                aria-label={p.label}
                title={p.label}
                aria-pressed={accent === key}
                onClick={() => dispatch(setAccent(key))}
              />
            ))}
          </div>
          <button type="button" onClick={() => dispatch(toggleMotion())}>{active ? 'Pause motion' : 'Play motion'}</button>
          <button type="button" onClick={() => dispatch(toggleTheme())}>{theme === 'dark' ? 'Light' : 'Dark'}</button>
        </div>
      </div>
    </header>
  );
}

const reveal = {
  initial: { opacity: 0, y: 50, rotateX: 18 },
  whileInView: { opacity: 1, y: 0, rotateX: 0 },
  viewport: { once: true, amount: 0.35 },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  style: { transformPerspective: 900 },
};

function Contact() {
  const [status, setStatus] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setStatus('Email address copied.');
    } catch {
      setStatus(`Copy failed. The address is ${profile.email}`);
    }
  };
  // No server needed: this opens the visitor's email app with the message filled in
  const send = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${form.get('name')}`);
    const body = encodeURIComponent(form.get('message'));
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('Your email app should open. If it does not, copy the address instead.');
  };
  return (
    <section id="contact" className="section wrap">
      <motion.div className="contact" {...reveal}>
        <div>
          <h2>Let's build something good.</h2>
          <p>Have a project or an opportunity? Send me a message.</p>
          <dl>
            <dt>Email</dt>
            <dd><a href={`mailto:${profile.email}`}>{profile.email}</a></dd>
            {profile.phone && (<><dt>Phone</dt><dd><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></dd></>)}
            {profile.linkedin && (<><dt>LinkedIn</dt><dd><a href={profile.linkedin} target="_blank" rel="noreferrer">linkedin.com/in/shivanshunigam</a></dd></>)}
            {profile.github && (<><dt>GitHub</dt><dd><a href={profile.github} target="_blank" rel="noreferrer">github.com/shivanshunigamhustle</a></dd></>)}
            {profile.location && (<><dt>Location</dt><dd>{profile.location}</dd></>)}
          </dl>
          <Magnetic><button className="btn" type="button" onClick={copy}>Copy email</button></Magnetic>
        </div>
        <form onSubmit={send}>
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" required />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" required />
          <button className="btn btn-primary" type="submit">Send message</button>
          <p className="status" role="status">{status}</p>
        </form>
      </motion.div>
    </section>
  );
}

export default function App() {
  const { theme, accent, motion: active } = useSelector((s) => s.ui);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.accent = accent;
    document.documentElement.dataset.motion = active ? 'on' : 'off';
  }, [theme, accent, active]);

  return (
    <MotionConfig reducedMotion={active ? 'never' : 'always'}>
      {webgl && (
        <Safe3D>
          <Suspense fallback={null}><Background theme={theme} accent={accent} animate={active} /></Suspense>
        </Safe3D>
      )}
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      <Nav />
      <main>
        <Hero />

        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[...skills, ...skills].map((s, i) => <span key={i}>{s}</span>)}
          </div>
        </div>

        <section id="experience" className="section wrap">
          <h2>Experience</h2>
          {experience.map((job) => (
            <motion.article key={job.company} className="job" {...reveal} viewport={{ once: true, amount: 0.2 }}>
              <div>
                <p className="period">{job.period}</p>
                <h3>{job.company}</h3>
                <p className="role">{job.role}</p>
              </div>
              <div>
                <ul className="points">{job.points.map((point) => <li key={point}>{point}</li>)}</ul>
                <div className="tags">{job.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </motion.article>
          ))}
        </section>

        <Projects />
        <SkillSphere />

        <section id="about" className="section wrap about">
          <h2>How I work</h2>
          <ol className="steps">
            {steps.map((step) => (
              <motion.li key={step.title} {...reveal}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </motion.li>
            ))}
          </ol>
        </section>

        <section id="education" className="section wrap">
          <h2>Education and achievements</h2>
          <div className="learning">
            <div className="schools">
              {education.map((school) => (
                <motion.article key={school.title} {...reveal}>
                  <h3>{school.title}</h3>
                  <p>{school.place}</p>
                  <strong>{school.score}</strong>
                </motion.article>
              ))}
            </div>
            <ul className="awards">
              {achievements.map((item) => <motion.li key={item} {...reveal}>{item}</motion.li>)}
            </ul>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="footer wrap">
        <span>&copy; {new Date().getFullYear()} {profile.name}</span>
        <div>
          {profile.github && <a href={profile.github}>GitHub</a>}
          {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </MotionConfig>
  );
}
