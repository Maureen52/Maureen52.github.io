// "Pour": the timeline fills as you scroll. Without JS, or with
// reduced motion, it stays fully filled.
const line = document.querySelector('.timeline');
const items = [...line.querySelectorAll('li')];
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
let queued = false;

function draw() {
  queued = false;
  const box = line.getBoundingClientRect();
  const mark = window.innerHeight * 0.65;
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const progress = reduce.matches || atEnd ? 1
    : Math.min(1, Math.max(0, (mark - box.top) / box.height));
  line.style.setProperty('--pour', progress);
  items.forEach(li => li.classList.toggle('filled', li.offsetTop <= progress * box.height));
}

function queue() {
  if (!queued) { queued = true; requestAnimationFrame(draw); }
}

addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
reduce.addEventListener('change', queue);
draw();
