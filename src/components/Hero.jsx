import { Component, lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { profile } from '../data';

const Portrait = lazy(() => import('./Scenes').then((m) => ({ default: m.Portrait })));

// If 3D cannot run on a device, show nothing extra and keep the normal photo
export class Safe3D extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export const webgl = (() => {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
})();

// A button that leans toward the pointer
export function Magnetic({ children }) {
  const active = useSelector((s) => s.ui.motion);
  const x = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 200, damping: 15 });
  const move = (e) => {
    if (!active || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - box.left - box.width / 2) * 0.25);
    y.set((e.clientY - box.top - box.height / 2) * 0.35);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.span className="magnetic" style={{ x, y }} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </motion.span>
  );
}

function RotatingWord() {
  const active = useSelector((s) => s.ui.motion);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (!active) return undefined;
    const timer = setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), 2600);
    return () => clearInterval(timer);
  }, [active]);

  return (
    <span className="word">
      <AnimatePresence mode="wait" initial={false}>
        <motion.em
          key={profile.roles[index]}
          initial={{ y: '90%', rotateX: -80, opacity: 0 }}
          animate={{ y: 0, rotateX: 0, opacity: 1 }}
          exit={{ y: '-90%', rotateX: 80, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          {profile.roles[index]}
        </motion.em>
      </AnimatePresence>
    </span>
  );
}

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const { theme, accent, motion: active } = useSelector((s) => s.ui);
  const [ready, setReady] = useState(false);
  const onReady = useCallback(() => setReady(true), []);

  return (
    <section className="hero wrap" id="top">
      <motion.div initial={active ? 'hidden' : false} animate="show" transition={{ staggerChildren: 0.1 }}>
        <motion.h1 variants={rise}>
          I build <RotatingWord />
        </motion.h1>
        <motion.p variants={rise}>{profile.intro}</motion.p>
        <motion.div className="actions" variants={rise}>
          <Magnetic><a className="btn btn-primary" href="#work">View work</a></Magnetic>
          {profile.resume && <Magnetic><a className="btn" href={profile.resume} download>Download resume</a></Magnetic>}
          <Magnetic><a className="btn" href="#contact">Contact me</a></Magnetic>
        </motion.div>
      </motion.div>

      <div className="stage">
        {/* Normal image until the 3D version is ready */}
        <img className={ready ? 'fallback gone' : 'fallback'} src="photo.png" alt={`Portrait of ${profile.name}`} />
        {webgl && (
          <Safe3D>
            <Suspense fallback={null}>
              <Portrait theme={theme} palette={accent} animate={active} onReady={onReady} />
            </Suspense>
          </Safe3D>
        )}
      </div>
    </section>
  );
}
