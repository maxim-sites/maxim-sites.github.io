const sequence = document.querySelector('.sequence');
const stage = sequence.querySelector('.stage');
const frames = [...stage.querySelectorAll('.frame')];
const images = frames.map(frame => frame.querySelector('img'));
const staticSequence = matchMedia('(prefers-reduced-motion: reduce), (max-height: 430px)');
const clamp = value => Math.max(0, Math.min(1, value));
let updatePending = false;

function renderSequence() {
  updatePending = false;
  if (staticSequence.matches) return;
  const bounds = sequence.getBoundingClientRect();
  const inset = parseFloat(getComputedStyle(stage).top);
  const progress = clamp((inset - bounds.top) / Math.max(1, bounds.height - stage.offsetHeight));
  const espresso = clamp((progress - .27) / .16);
  const cappuccino = clamp((progress - .64) / .18);
  frames[0].style.opacity = Number(espresso < 1);
  frames[1].style.opacity = cappuccino < 1 ? espresso : 0;
  frames[2].style.opacity = cappuccino;

  const beansTravel = clamp(progress / .43);
  const coffeeTravel = clamp((progress - .27) / .55);
  images[0].style.transform = `translateY(${-9 + beansTravel * 18}%) scale(1.24)`;
  images[1].style.transform = `translateY(${(coffeeTravel - .5) * -12}%) scale(1.17)`;
  images[2].style.transform = `scale(${1.08 - cappuccino * .08})`;
  stage.style.setProperty('--progress', progress);
}

function scheduleRender() {
  if (updatePending || staticSequence.matches) return;
  updatePending = true;
  requestAnimationFrame(renderSequence);
}

function configureMotion() {
  sequence.classList.toggle('is-animated', !staticSequence.matches);
  if (staticSequence.matches) {
    frames.forEach(frame => frame.style.removeProperty('opacity'));
    images.forEach(image => image.style.removeProperty('transform'));
  } else {
    scheduleRender();
  }
}

addEventListener('scroll', scheduleRender, { passive: true });
addEventListener('resize', scheduleRender);
staticSequence.addEventListener('change', configureMotion);
configureMotion();
