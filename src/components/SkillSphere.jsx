import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';
import { skills } from '../data';

// Spread the words evenly over a sphere (Fibonacci lattice)
const points = skills.map((name, i) => {
  const y = 1 - ((i + 0.5) / skills.length) * 2;
  const r = Math.sqrt(1 - y * y);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return { name, x: Math.cos(a) * r, y, z: Math.sin(a) * r };
});

export default function SkillSphere() {
  const active = useSelector((s) => s.ui.motion);
  const box = useRef(null);
  const items = useRef([]);
  const state = useRef({ rx: -0.3, ry: 0, vx: 0, vy: 0.004, drag: null });

  useEffect(() => {
    let frame;
    const draw = () => {
      const s = state.current;
      if (active && !s.drag) {
        s.vx *= 0.95;
        s.vy += (0.004 - s.vy) * 0.02;
        s.rx += s.vx;
        s.ry += s.vy;
      }
      const radius = box.current.clientWidth * 0.4;
      points.forEach((p, i) => {
        const x = p.x * Math.cos(s.ry) + p.z * Math.sin(s.ry);
        const z1 = p.z * Math.cos(s.ry) - p.x * Math.sin(s.ry);
        const y = p.y * Math.cos(s.rx) - z1 * Math.sin(s.rx);
        const z = p.y * Math.sin(s.rx) + z1 * Math.cos(s.rx);
        const depth = (z + 1) / 2;
        const el = items.current[i];
        el.style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${0.65 + depth * 0.55})`;
        el.style.opacity = 0.25 + depth * 0.75;
        el.style.zIndex = Math.round(depth * 100);
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const down = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    state.current.drag = { x: e.clientX, y: e.clientY };
  };
  const move = (e) => {
    const s = state.current;
    if (!s.drag) return;
    s.vy = (e.clientX - s.drag.x) * 0.006;
    s.vx = -(e.clientY - s.drag.y) * 0.006;
    s.ry += s.vy;
    s.rx += s.vx;
    s.drag = { x: e.clientX, y: e.clientY };
  };
  const up = () => { state.current.drag = null; };

  return (
    <section id="skills" className="section wrap skills">
      <div>
        <h2>What I work with</h2>
        <p>Drag the sphere to spin it.</p>
      </div>
      <ul ref={box} className="sphere" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {points.map((p, i) => (
          <li key={p.name} ref={(el) => { items.current[i] = el; }}>{p.name}</li>
        ))}
      </ul>
    </section>
  );
}
