'use strict';
// Paste the link to the finished .apk between the quotes when there is one.
// It must be a file on this project's own GitHub releases page, any other link is ignored.
const DOWNLOAD = 'https://github.com/TSGoffical/SCARYBULLSHIT/releases/download/v0.2/scarybullshit.apk';
const ALLOWED = 'https://github.com/TSGoffical/SCARYBULLSHIT/releases/';

const $ = id => document.getElementById(id);
// Builds an element. Text always goes in as plain text, never as HTML.
function el(tag, props = {}, ...kids) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...kids);
  return e;
}

// A pretend Windows box. It is only a <div> on this page.
function win(title, kids, button, left, top) {
  const x = el('button', { type: 'button', ariaLabel: 'Close' }, 'X');
  const ok = el('button', { type: 'button' }, button);
  const w = el('div', { className: 'win', role: 'dialog', ariaLabel: title },
    el('div', { className: 'bar' }, el('span', {}, title), x),
    el('div', { className: 'in' }, ...kids, ok));
  w.style.left = left;
  w.style.top = top;
  x.onclick = ok.onclick = () => { w.remove(); w.onclosed?.(); };
  document.body.append(w);
  return { w, ok };
}
const pic = name => el('img', { src: `img/${name}.gif`, alt: '' });

function safeLink(link) {
  try { return new URL(link).href.startsWith(ALLOWED); } catch { return false; }
}
if (safeLink(DOWNLOAD)) {
  $('dl').href = DOWNLOAD;
  $('state').textContent = 'Version 0.2. Downloads a 50 MB .apk file for Meta Quest.';
} else {
  $('state').textContent = 'Not finished yet! The button is just for show until it is.';
  $('dl').onclick = e => {
    e.preventDefault();
    if ($('bar')) return;
    const msg = el('p', { ariaLive: 'polite' }, 'Counting trees...');
    const bar = el('progress', { id: 'bar', max: 100, value: 0, ariaLabel: 'Pretend download' });
    const { w, ok } = win('Downloading field...', [pic('spin'), msg, bar], 'Cancel', 'max(12px, calc(50vw - 165px))', '22vh');
    const says = ['Counting trees...', 'Attaching arms...', 'Removing legs...', 'Asking body...'];
    let n = 0;
    const t = setInterval(() => {
      n += 3;
      bar.value = Math.min(n, 99);
      msg.textContent = says[Math.min(3, Math.floor(n / 25))];
      if (n >= 99) {
        clearInterval(t);
        msg.textContent = "99%. The game isn't finished yet. Come back soon!";
        ok.textContent = 'OK';
      }
    }, 110);
    w.onclosed = () => clearInterval(t);
    ok.focus();
  };
}

const nope = ['not this one', 'bigger', 'the BIG one', 'colder', 'this is a rectangle'];
let k = 0;
document.querySelectorAll('.decoy').forEach(b => { b.onclick = () => { b.textContent = nope[k++ % nope.length]; }; });
$('claim').onclick = () => $('tree').replaceChildren(el('img', { src: 'img/shot4.gif', alt: 'Your tree' }), el('br'), 'that was it');

// Three pretend pop-ups, one after another, then never again this visit.
const pops = [
  ['WARNING', 'head', 'Your computer has 0 fields.', 'OK'],
  ['hello', 'wave', 'you closed the other one', 'sorry'],
  ['last one', 'spin', 'ok bye', 'bye'],
];
function pop(i) {
  if (i >= pops.length) { try { sessionStorage.popped = 1; } catch {} return; }
  const [title, img, text, button] = pops[i];
  win(title, [pic(img), el('p', {}, text)], button, `max(12px, min(${8 + i * 22}vw, calc(100vw - 342px)))`, `${30 + i * 12}vh`)
    .w.onclosed = () => setTimeout(pop, 500, i + 1);
}
let seen;
try { seen = sessionStorage.popped; } catch {}
if (!seen) setTimeout(pop, 4000, 0);
