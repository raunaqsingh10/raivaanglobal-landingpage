// Shared timeline for the hero film's drawn scenes (see build-hero-film.sh).
// Each scene page holds #stage (a photograph and an SVG in the photograph's own
// pixel coordinates) and calls scene({...}). render-drawing.cjs then calls
// window.setT(seconds) for every frame.
//
// Markup conventions, all timed in seconds:
//   data-in="a b"          fades in between a and b (data-o: final opacity)
//   data-out="a b"         fades out between a and b (combines with data-in)
//   data-draw="a b"        a stroke with pathLength="1" draws itself
//   data-move="#path a b"  a marker travels along #path between a and b
//   data-pulse="t r"       a circle ripples out to radius r from time t
//   data-dim="a b"         a maroon element turns quiet grey between a and b

const OUT_W = 1440, OUT_H = 1800;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const span = (t, a, b) => ease((t - a) / (b - a));
const lerp = (a, b, p) => a + (b - a) * p;
const pair = (s) => s.trim().split(/\s+/).map(Number);
const MAROON = [184, 68, 91], QUIET = [120, 118, 112];

function scene({ w, h, zoom = [1, 1.06], focus = [0.5, 0.5], dur, photo = () => 1, extra = () => {} }) {
  const stage = document.getElementById('stage');
  stage.style.width = w + 'px'; stage.style.height = h + 'px';
  const img = document.getElementById('photo');
  const q = (s) => Array.from(document.querySelectorAll(s));
  const moves = q('[data-move]').map((el) => {
    const [id, a, b] = el.dataset.move.split(/\s+/);
    const path = document.querySelector(id);
    return { el, path, len: path.getTotalLength(), a: +a, b: +b };
  });

  window.setT = (t) => {
    // Camera: a slow push towards the focus point, never past the photograph's edge.
    const z = lerp(zoom[0], zoom[1], ease(t / dur));
    const base = Math.max(OUT_W / w, OUT_H / h);
    const vw = OUT_W / (base * z), vh = OUT_H / (base * z);
    const left = clamp(focus[0] * w - vw / 2, 0, w - vw), top = clamp(focus[1] * h - vh / 2, 0, h - vh);
    stage.style.transform = `scale(${base * z}) translate(${-left}px, ${-top}px)`;
    img.style.opacity = String(photo(t));

    q('[data-in],[data-out]').forEach((el) => {
      let o = +(el.dataset.o || 1);
      if (el.dataset.in) { const [a, b] = pair(el.dataset.in); o *= span(t, a, b); }
      if (el.dataset.out) { const [a, b] = pair(el.dataset.out); o *= 1 - span(t, a, b); }
      el.setAttribute('opacity', o.toFixed(3));
    });
    q('[data-draw]').forEach((el) => {
      const [a, b] = pair(el.dataset.draw), p = span(t, a, b);
      el.style.strokeDasharray = '1 1'; el.style.strokeDashoffset = String(1 - p);
      el.style.visibility = p > 0 ? 'visible' : 'hidden';
    });
    moves.forEach(({ el, path, len, a, b }) => {
      const p = clamp((t - a) / (b - a));
      const pt = path.getPointAtLength(len * (p * p * (3 - 2 * p) * 0.35 + p * 0.65));
      el.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      el.style.visibility = t >= a ? 'visible' : 'hidden';
    });
    q('[data-pulse]').forEach((el) => {
      const [t0, r] = pair(el.dataset.pulse), p = clamp((t - t0) / 1.4);
      el.setAttribute('r', (r * (1 - (1 - p) ** 3)).toFixed(1));
      el.setAttribute('opacity', p > 0 && p < 1 ? (0.9 * (1 - p)).toFixed(3) : '0');
    });
    q('[data-dim]').forEach((el) => {
      const [a, b] = pair(el.dataset.dim), p = span(t, a, b);
      const c = MAROON.map((v, i) => Math.round(lerp(v, QUIET[i], p)));
      el.style.setProperty('--threat', `rgb(${c.join(',')})`);
    });
    extra(t);
  };
  window.setT(0);
}
