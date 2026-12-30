// One clip at a time.
document.addEventListener('play', (e) => {
  document.querySelectorAll('video').forEach((v) => { if (v !== e.target) v.pause(); });
}, true);

// A play button over each poster; the browser's own controls take over from there.
document.querySelectorAll('.screen').forEach((screen) => {
  const video = screen.querySelector('video');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'play';
  button.setAttribute('aria-label', `Play ${video.getAttribute('aria-label')}`);
  button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  video.controls = false;
  button.addEventListener('click', () => { video.play(); video.focus(); });
  video.addEventListener('play', () => { video.controls = true; button.remove(); }, { once: true });
  screen.append(button);
});

// The thread sews its way down the ceremony as you read.
const thread = document.querySelector('.thread');
if (thread) {
  let queued = false;
  const sew = () => {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    thread.style.setProperty('--sewn', max > 0 ? Math.min(1, scrollY / max) : 0);
  };
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(sew); } };
  addEventListener('scroll', queue, { passive: true });
  addEventListener('resize', queue);
  sew();
}

// Labels are stitched down as they come into view.
const labels = document.querySelectorAll('.label');
if (labels.length && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  labels.forEach((l) => l.classList.add('unsewn'));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.remove('unsewn'); io.unobserve(e.target); }
  }), { threshold: 0.6 });
  labels.forEach((l) => io.observe(l));
}

// Reynolds sews secrets into the lining.
const hem = document.querySelector('.hem');
const pull = hem.querySelector('.hem-thread');
pull.addEventListener('click', () => {
  pull.setAttribute('aria-expanded', String(hem.classList.toggle('turned')));
});

// On the homepage, the loose basting thread on the couturier's sleeve falls the length of the
// page as you scroll and pools above the hem.
const sketch = document.querySelector('.hero > img');
if (sketch) {
  const NS = 'http://www.w3.org/2000/svg';
  const fall = document.createElementNS(NS, 'svg');
  fall.setAttribute('class', 'fall');
  fall.setAttribute('aria-hidden', 'true');
  fall.innerHTML = '<defs><linearGradient id="dye" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="0"><stop stop-color="#b01e63"/><stop stop-color="#b01e63"/><stop stop-color="#ec6aa5"/><stop offset="1" stop-color="#ec6aa5"/></linearGradient></defs><path stroke="url(#dye)"/>';
  document.body.append(fall);
  const path = fall.querySelector('path');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };
  let points = [], total = 0, poolAt = 0, poolY = 0;
  let shown = 0, animRaf = 0, animDir = 0, pooled = false;

  const stopAnim = () => {
    if (animRaf) { cancelAnimationFrame(animRaf); animRaf = 0; animDir = 0; }
  };

  const render = (len) => {
    shown = len;
    path.style.strokeDashoffset = total - len;
  };

  const scrollLength = () => {
    const tip = scrollY + innerHeight * 0.8;
    let lo = 0, hi = points.length - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (points[mid].y < tip && points[mid].l < poolAt) lo = mid + 1; else hi = mid; }
    return points[lo].l;
  };

  const animatePool = () => {
    if (animDir === 1 || pooled) return;
    stopAnim();
    animDir = 1;
    const from = shown;
    const span = Math.max(1, total - poolAt);
    const duration = Math.max(250, 3000 * Math.min(1.2, (total - from) / span));
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      render(from + (total - from) * eased);
      if (t < 1) {
        animRaf = requestAnimationFrame(step);
      } else {
        animRaf = 0;
        animDir = 0;
        pooled = true;
      }
    };
    animRaf = requestAnimationFrame(step);
  };

  const animateUncoil = () => {
    if (animDir === -1) return;
    stopAnim();
    animDir = -1;
    const from = shown;
    const span = Math.max(1, total - poolAt);
    const duration = Math.max(250, 1800 * Math.min(1.2, Math.max(0, from - poolAt) / span + 0.15));
    const t0 = performance.now();
    const step = (now) => {
      const target = scrollLength();
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 2);
      const next = from + (target - from) * eased;
      render(next);
      if (t < 1 && next > target + 0.5) {
        animRaf = requestAnimationFrame(step);
      } else {
        animRaf = 0;
        animDir = 0;
        render(target);
      }
    };
    animRaf = requestAnimationFrame(step);
  };

  const draw = () => {
    if (!total) return;
    if (still.matches) {
      stopAnim();
      pooled = true;
      render(total);
      return;
    }
    const max = document.documentElement.scrollHeight - innerHeight;
    if (scrollY >= max - 80) {
      if (pooled) render(total);
      else animatePool();
      return;
    }
    pooled = false;
    const target = scrollLength();
    if (shown > poolAt + 1) {
      animateUncoil();
    } else if (animDir !== -1) {
      stopAnim();
      render(target);
    }
  };

  const spin = () => {
    // Where the last stitch is: the sketch is fitted inside its box, so undo that.
    const box = sketch.getBoundingClientRect();
    const scale = Math.min(box.width / 1130, box.height / 1500);
    const slack = parseFloat(getComputedStyle(sketch).objectPosition) / 100;
    const startX = box.left + scrollX + (box.width - 1130 * scale) * slack + 150 * scale;
    const startY = box.top + scrollY + (box.height - 1500 * scale) / 2 + 1030 * scale;
    const boxEnd = box.bottom + scrollY;

    const hemBox = document.querySelector('.hem');
    const hemEnd = hemBox.offsetTop + hemBox.offsetHeight;
    const gutter = parseFloat(getComputedStyle(document.querySelector('.hero')).paddingLeft);
    const lane = gutter * 0.45, sway = gutter * 0.22;
    const rx = Math.min(96, innerWidth * 0.15), ry = rx * 0.2;
    poolY = hemEnd - 58;

    points = [];
    for (let y = startY; y < poolY; y += 6) {
      const swing = ease((y - boxEnd) / 200) * ease((poolY - y) / 200);
      points.push({ x: startX + (lane - startX) * ease((y - startY) / (boxEnd - startY)) + sway * swing * Math.sin((y - boxEnd) / 170), y });
    }
    const fallen = points.length;
    for (let a = 0; a <= Math.PI * 9.4; a += 0.12) {
      const r = 1 - 0.3 * ease(a / 16) + 0.24 * ease((a - 16) / 13);
      const drift = ease(a / 6) * Math.sin(a * 0.37) * rx * 0.2;
      points.push({ x: lane + rx - rx * r * Math.cos(a) + drift, y: poolY + ry * r * Math.sin(a) + ry * 0.22 * ease(a / 6) * Math.sin(a * 0.53) });
    }
    total = 0;
    points.forEach((p, i) => {
      if (i) total += Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y);
      p.l = total;
    });
    poolAt = points[fallen].l;

    fall.setAttribute('width', document.documentElement.clientWidth);
    fall.setAttribute('height', hemEnd);
    path.setAttribute('d', 'M' + points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L'));
    total = path.getTotalLength();
    path.style.strokeDasharray = `${total} ${total}`;

    // Lighter dye once the thread reaches the navy.
    const navy = document.querySelector('.ceremonies').offsetTop / hemEnd;
    const dye = fall.querySelector('linearGradient');
    dye.setAttribute('y2', hemEnd);
    dye.children[1].setAttribute('offset', navy);
    dye.children[2].setAttribute('offset', navy);
    draw();
  };

  let waiting = false;
  addEventListener('scroll', () => {
    if (!waiting) { waiting = true; requestAnimationFrame(() => { waiting = false; draw(); }); }
  }, { passive: true });
  new ResizeObserver(spin).observe(document.body);
  addEventListener('resize', spin);
  still.addEventListener('change', draw);

  // The woodcock starts on the couturier's shoulder, then flies down to its place on the hem.
  const nest = document.querySelector('.hem .bird');
  if (!still.matches && scrollY < innerHeight / 2) {
    const PERCH = 1200, FLIGHT = 4200;
    const flier = nest.cloneNode(true);
    flier.classList.add('flier');
    const wing = document.createElementNS(NS, 'path');
    wing.setAttribute('d', 'M66 30C72 8 88-8 108-16c0 22-4 42-12 56Z');
    wing.setAttribute('fill', 'currentColor');
    flier.append(wing);
    document.body.append(flier);
    nest.style.visibility = 'hidden';

    const navyFrom = document.querySelector('.ceremonies');
    let clock = 0, last = 0, face = 1;
    const land = () => { flier.remove(); nest.style.visibility = ''; };
    const fly = (now) => {
      if (still.matches) return land();
      // Hold on the shoulder until the sketch is there; don't skip ahead after a stalled frame.
      if (last && sketch.complete) clock += Math.min(50, now - last);
      last = now;
      const t = Math.min(1, Math.max(0, (clock - PERCH) / FLIGHT));
      if (t === 1) return land();

      // Measured every frame, so resizing or scrolling mid-flight is fine.
      const box = sketch.getBoundingClientRect(), end = nest.getBoundingClientRect();
      const fit = Math.min(box.width / 1130, box.height / 1500);
      const slack = parseFloat(getComputedStyle(sketch).objectPosition) / 100;
      const footX = box.left + (box.width - 1130 * fit) * slack + 340 * fit;
      const footY = box.top + (box.height - 1500 * fit) / 2 + 752 * fit;
      const unit = end.width / 132;
      const fromX = footX - 12 * unit, fromY = footY - 35 * unit;
      const toX = end.left + end.width / 2, toY = end.top + end.height / 2;

      // An S-curve: off to the left, across the page, and back in facing left.
      const u = ease(t), sweep = Math.min(200, innerWidth * 0.16);
      const x = fromX + (toX - fromX) * u - sweep * Math.sin(u * Math.PI * 2);
      const y = fromY + (toY - fromY) * u - 36 * Math.sin(Math.PI * Math.min(1, t / 0.25));
      const heading = (toX - fromX) - sweep * Math.PI * 2 * Math.cos(u * Math.PI * 2);
      face += ((heading > 0 ? -1 : 1) - face) * (t ? 0.14 : 0);
      const air = ease(t / 0.06) * ease((1 - t) / 0.08);

      flier.style.width = `${end.width}px`;
      flier.style.transform = `translate(${x + scrollX - end.width / 2}px, ${y + scrollY - end.height / 2}px) scaleX(${face}) rotate(${-24 * air * Math.sin(Math.PI * t)}deg)`;
      wing.setAttribute('transform', `translate(0 34) scale(1 ${air * (0.3 + 0.7 * Math.cos(clock / 48))}) translate(0 -34)`);
      flier.classList.toggle('on-navy', y > navyFrom.getBoundingClientRect().top);
      requestAnimationFrame(fly);
    };
    requestAnimationFrame(fly);
  }
}
