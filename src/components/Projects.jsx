import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { projects } from '../data';
import { closeProject, openProject, setFilter } from '../store';

const categories = ['All', ...new Set(projects.map((p) => p.category))];

function Shot({ project }) {
  const [missing, setMissing] = useState(false);
  return (
    <div className="shot">
      {missing || !project.image
        ? <span className="shot-title">{project.title}</span>
        : <img src={project.image} alt={`Preview of ${project.title}`} onError={() => setMissing(true)} />}
    </div>
  );
}

// Card that tilts in 3D toward the pointer
function Card({ project }) {
  const dispatch = useDispatch();
  const active = useSelector((s) => s.ui.motion);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, color-mix(in srgb, var(--accent) 22%, transparent), transparent 65%)`;

  const move = (e) => {
    if (!active || e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width;
    const py = (e.clientY - box.top) / box.height;
    rotateX.set((0.5 - py) * 12);
    rotateY.set((px - 0.5) * 12);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const reset = () => { rotateX.set(0); rotateY.set(0); };

  return (
    <motion.li
      layout={active}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: active ? 0.4 : 0 }}
    >
      <motion.button
        type="button"
        className="card"
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        onPointerMove={move}
        onPointerLeave={reset}
        onClick={() => dispatch(openProject(project.id))}
      >
        <motion.span className="glare" style={{ background: glare }} />
        <Shot project={project} />
        <span className="card-title">{project.title}</span>
        <span className="card-text">{project.summary}</span>
        <span className="tags">{project.tags.map((t) => <span key={t}>{t}</span>)}</span>
      </motion.button>
    </motion.li>
  );
}

function Details() {
  const dispatch = useDispatch();
  const id = useSelector((s) => s.ui.openProject);
  const project = projects.find((p) => p.id === id);
  const ref = useRef(null);

  useEffect(() => {
    if (project && !ref.current.open) ref.current.showModal();
  }, [project]);

  // The native <dialog> handles focus and the Escape key
  return (
    <dialog
      ref={ref}
      className="dialog"
      onClose={() => dispatch(closeProject())}
      onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}
    >
      {project && (
        <div className="dialog-body">
          <Shot key={project.id} project={project} />
          <h3>{project.title}</h3>
          <p className="period">{project.date}</p>
          <p>{project.summary}</p>
          <ul className="points">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="actions">
            {project.demo && <a className="btn btn-primary" href={project.demo}>Live demo</a>}
            {project.code && <a className="btn" href={project.code}>Source code</a>}
            <button className="btn" type="button" onClick={() => ref.current.close()}>Close</button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects() {
  const dispatch = useDispatch();
  const filter = useSelector((s) => s.ui.filter);
  const visible = projects.filter((p) => filter === 'All' || p.category === filter);

  return (
    <section id="work" className="section wrap">
      <h2>Selected work</h2>
      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map((c) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => dispatch(setFilter(c))}>
            {filter === c && <motion.span layoutId="pill" className="pill" />}
            <span>{c}</span>
          </button>
        ))}
      </div>
      <ul className="grid">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => <Card key={p.id} project={p} />)}
        </AnimatePresence>
      </ul>
      <Details />
    </section>
  );
}
