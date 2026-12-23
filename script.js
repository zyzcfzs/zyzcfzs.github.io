"use strict";

const root = document.documentElement;
const header = document.querySelector(".masthead");
const nav = header.querySelector("nav");
const navLinks = [...nav.querySelectorAll("a")];
const menu = header.querySelector(".menu");
const sections = navLinks.map(link => document.querySelector(link.hash));
document.querySelector("#year").textContent = new Date().getFullYear();

function setMenu(open) {
  header.classList.toggle("expanded", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => {
  const open = !header.classList.contains("expanded");
  setMenu(open);
  if (open) navLinks[0].focus();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && header.classList.contains("expanded")) {
    setMenu(false);
    menu.focus();
  }
});
document.addEventListener("click", event => {
  if (!menu.contains(event.target)) setMenu(false);
});
header.addEventListener("focusout", event => {
  if (!header.contains(event.relatedTarget)) setMenu(false);
});
matchMedia("(max-width: 820px)").addEventListener("change", () => setMenu(false));

let active = -1;
function updateNav() {
  header.classList.toggle("filled", scrollY > 30);
  const nearBottom = scrollY + innerHeight >= root.scrollHeight - 3;
  const line = Math.min(innerHeight * .36, 260);
  let index = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= line) index = i;
  });
  if (nearBottom) index = sections.length - 1;
  if (active === index) return;
  if (active >= 0) navLinks[active].removeAttribute("aria-current");
  navLinks[index].setAttribute("aria-current", "location");
  active = index;
}
window.addEventListener("scroll", updateNav, {passive:true});
window.addEventListener("resize", updateNav);

// The complete gallery is plain HTML. Only controls and presentation need JS.
const grid = document.querySelector("#grid");
const cards = [...grid.children];
const filters = document.querySelectorAll("[data-filter]");
const more = document.querySelector(".more");
const counter = document.querySelector("#result-count");
const modal = document.querySelector("dialog");
const featuredCount = 6;
let category = "all";
let expanded = false;

function displayProjects(animate = false) {
  let count = 0;
  cards.forEach((card, index) => {
    const show = category === "all" ? expanded || index < featuredCount : card.dataset.category === category;
    const wasHidden = card.hidden;
    card.hidden = !show;
    card.classList.remove("filter-in");
    if (!show) return;
    if (animate && wasHidden) {
      card.style.animationDelay = Math.min(count, 4) * 40 + "ms";
      card.classList.add("filter-in");
    }
    count++;
  });
  more.hidden = category !== "all" || cards.length <= featuredCount;
  more.setAttribute("aria-expanded", expanded);
  more.querySelector("span").textContent = expanded ? "Show fewer projects" : "Show all " + cards.length + " projects";
  counter.textContent = "Showing " + count + " of " + cards.length + " projects.";
  updateNav();
}
filters.forEach(button => button.addEventListener("click", () => {
  if (category === button.dataset.filter) return;
  category = button.dataset.filter;
  expanded = false;
  filters.forEach(filter => filter.setAttribute("aria-pressed", filter === button));
  displayProjects(true);
}));
more.addEventListener("click", () => {
  expanded = !expanded;
  displayProjects(true);
  if (expanded) {
    const first = cards[featuredCount];
    first.querySelector("button,a")?.focus({preventScroll:true});
    first.scrollIntoView({block:"nearest"});
  } else {
    more.scrollIntoView({block:"center"});
  }
});

if (typeof modal.showModal === "function") {
  const dialogContent = modal.querySelector(".dialog-content");
  grid.classList.add("interactive");
  // CSS extends these title buttons across the cards, beneath the separate links.
  cards.forEach(card => {
    const title = card.querySelector("h3");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = title.textContent;
    button.setAttribute("aria-haspopup", "dialog");
    title.replaceChildren(button);
    button.addEventListener("click", () => {
      const copy = card.querySelector(".project-body").cloneNode(true);
      copy.querySelector("h3").id = "project-name";
      copy.querySelector("h3").textContent = button.textContent;
      copy.querySelector(".read-detail")?.remove();
      if (!copy.querySelector(".project-links a")) copy.querySelector(".project-links").remove();
      dialogContent.replaceChildren(card.querySelector(".art").cloneNode(true), copy);
      modal.showModal();
      modal.scrollTop = 0;
    });
  });
  modal.querySelector(".close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", event => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) modal.close();
  });
} else {
  document.querySelectorAll(".read-detail").forEach(label => label.hidden = true);
}

const copyButton = document.querySelector(".copy");
const copyStatus = document.querySelector(".email [role=status]");
let timer;
copyButton.addEventListener("click", async () => {
  const address = document.querySelector(".email a");
  try {
    await navigator.clipboard.writeText(address.textContent);
    copyStatus.textContent = "Email copied";
  } catch {
    const selection = window.getSelection();
    selection.selectAllChildren(address);
    copyStatus.textContent = "Address selected. Use Copy to save it.";
  }
  clearTimeout(timer);
  timer = setTimeout(() => { copyStatus.textContent = ""; }, 3400);
});

root.classList.add("enhanced");
displayProjects();
setupDusk();
setupMusic();

function setupDusk() {
  const canvas = document.querySelector(".scene canvas");
  const context = canvas.getContext("2d");
  const toggle = document.querySelector(".motion");
  if (!context) { toggle.hidden = true; return; }

  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let paused = preference.matches;
  let visible = true;
  let request = 0, last = 0, clock = 0;
  let w, h, artWidth, artHeight, offsetX, offsetY, narrow;
  const rand = Math.random;
  const points = n => Array.from({length:n}, () => ({
    x:rand(), y:rand(), seed:rand() * 6.28, speed:.45 + rand(), size:rand()
  }));
  const stars = points(75);
  const glints = points(46);
  const fireflies = points(26);
  const colors = {star:"#fff2e2", gold:"#ffd687", warm:"#ffb248", water:"#fff8ac"};

  function resize() {
    // The canvas uses CSS pixels so the light clusters stay crisp and square.
    narrow = matchMedia("(max-width: 700px)").matches;
    w = canvas.width = canvas.clientWidth;
    h = canvas.height = canvas.clientHeight;
    const photo = canvas.previousElementSibling;
    const alignment = getComputedStyle(photo).objectPosition.split(" ");
    const ratio = 1923 / 818;
    artWidth = Math.max(w, photo.clientHeight * ratio);
    artHeight = artWidth / ratio;
    offsetX = (w - artWidth) * parseFloat(alignment[0]) / 100;
    offsetY = photo.offsetTop + (photo.clientHeight - artHeight) * parseFloat(alignment[1]) / 100;
    draw(clock);
  }

  function pixel(x, y, size, color, alpha) {
    context.fillStyle = color;
    context.globalAlpha = alpha;
    context.fillRect(Math.floor(x), Math.floor(y), size, size);
  }

  function draw(t) {
    context.clearRect(0,0,w,h);
    for (const s of stars) {
      const x = s.x * w, y = s.y * h * .53;
      const glow = .5 + .5 * Math.sin(t * s.speed * 1.65 + s.seed);
      const size = s.size > .68 ? 2 : 1;
      if (y < 72 && x > w * .28) continue;
      if (narrow && y > 95 && x > w * .05 && x < w * .94) continue;
      if (!narrow && x < w * .52 && y > h * .24) continue;
      pixel(x, y, size, colors.star, .15 + glow * .76);
      if (s.size > .87 && glow > .62) {
        const brightness = (glow - .62) * 1.9;
        [-2,2].forEach(d => {
          pixel(x+d, y, 2, colors.gold, brightness);
          pixel(x, y+d, 2, colors.gold, brightness);
        });
      }
    }
    // A short meteor trail appears occasionally, well above the skyline.
    const phase = (t + 1) % 13;
    if (!narrow && phase < 1.45) {
      for (let i=0; i<35; i++) {
        const x = w * .67 - phase * 140 + i * 2;
        const y = h * .09 + phase * 62 - i;
        pixel(x, y, 2, colors.star, (1-i/35) * Math.sin(phase * Math.PI / 1.45));
      }
    }
    for (const s of glints) {
      const x = offsetX + (.557 + s.x * .069) * artWidth;
      const y = offsetY + (.712 + s.y * .09) * artHeight;
      context.globalAlpha = .68 * (.5 + .5 * Math.cos(s.seed + t * s.speed * 4));
      context.fillStyle = colors.water;
      context.fillRect(Math.round(x),Math.round(y), 2 + Math.round(s.size * 9), 2);
    }
    for (const f of fireflies) {
      const x = offsetX + (.31 + f.x * .66) * artWidth + 13 * Math.cos(f.seed + t * f.speed);
      const y = offsetY + (.74 + f.y * .21) * artHeight + 8 * Math.sin(t * f.speed + f.seed);
      const glow = (.5 + .5 * Math.sin(f.seed + 1.6 * t * f.speed)) ** 2;
      const size = f.size > .65 ? 3 : 2;
      pixel(x-4,y-4,size+8,colors.warm,glow * .07);
      pixel(x-1,y-1,size+2,colors.warm,glow * .32);
      pixel(x,y,size,colors.gold,glow);
    }
  }

  function frame(now) {
    request = requestAnimationFrame(frame);
    if (now-last < 40) return;
    clock += Math.min(.08,(now-last)/1000);
    last = now;
    draw(clock);
  }
  function update() {
    root.classList.toggle("paused",paused);
    root.classList.toggle("motion-allowed",!paused);
    toggle.classList.toggle("play",paused);
    toggle.title = paused ? "Play animation" : "Pause animation";
    toggle.setAttribute("aria-label",toggle.title);
    cancelAnimationFrame(request);
    if (!paused && visible && !document.hidden) request = requestAnimationFrame(frame);
  }
  toggle.addEventListener("click", () => {paused = !paused; update();});
  preference.addEventListener("change", e => {paused = e.matches; update();});
  new IntersectionObserver(([entry]) => {visible = entry.isIntersecting; update();}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  document.addEventListener("visibilitychange", update);
  resize();
  update();
}

// A short original chord loop. No audio loads or starts before a user gesture.
function setupMusic() {
  const button = document.querySelector("#audio");
  if (!window.AudioContext) {button.hidden = true; return;}
  let context;
  let master;
  let interval, measure = 0;
  const chords = [
    [46,53,57,62,65], [50,57,60,65,69], [43,50,53,58,62], [48,55,58,62,65],
    [41,48,55,57,60], [45,52,55,60,64], [46,53,57,60,65], [48,55,58,62,67]
  ];

  function note(midi, start, volume, sustain) {
    const wave = context.createOscillator();
    const envelope = context.createGain();
    wave.frequency.value = 440 * 2 ** ((midi-69)/12);
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(volume, start + .09);
    envelope.gain.exponentialRampToValueAtTime(.0001, start + sustain);
    wave.connect(envelope).connect(master);
    wave.start(start);
    wave.stop(start + sustain + .05);
  }
  function playMeasure() {
    const chord = chords[measure % chords.length];
    const now = context.currentTime;
    chord.forEach((pitch,i) => note(pitch,now+i*.045,.07,4.8));
    note(chord[3]+12,now+.8,.05,2.3);
    note(chord[measure%2 ? 2 : 4]+12,now+2,.047,2);
    measure++;
  }
  function silence() {
    clearInterval(interval);
    if (context) {
      const previous = context;
      master.gain.setTargetAtTime(0,previous.currentTime,.04);
      setTimeout(() => previous.close(), 260);
      context = null;
    }
    button.setAttribute("aria-pressed","false");
    button.title = "Play ambient music";
    button.querySelector(".tone").setAttribute("href","#mute");
  }
  button.addEventListener("click", async () => {
    if (context) return silence();
    try {
      const current = context = new AudioContext();
      master = context.createGain();
      master.gain.value = .43;
      master.connect(context.destination);
      await current.resume();
      if (current !== context) return;
      playMeasure();
      interval = setInterval(playMeasure,3200);
      button.setAttribute("aria-pressed","true");
      button.title = "Mute ambient music";
      button.querySelector(".tone").setAttribute("href","#sound");
    } catch {
      silence();
      button.hidden = true;
    }
  });
  window.addEventListener("pagehide", silence);
}
