// Meta Pixel. It loads only after the visitor presses "Allow". Without a pixel ID, nothing is shown or loaded.
const PIXEL_ID = '';

(() => {
  if (!PIXEL_ID && !new URLSearchParams(location.search).has('consent-preview')) return;
  const KEY = 'ad-measurement', root = new URL('.', document.currentScript.src);
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = v => { try { localStorage.setItem(KEY, v); } catch { /* storage is blocked: ask again next time */ } };

  let loaded = false;
  const load = () => {
    if (loaded || !PIXEL_ID) return;
    loaded = true;
    const f = window.fbq = window._fbq = function () { f.callMethod ? f.callMethod.apply(f, arguments) : f.queue.push(arguments); };
    f.push = f; f.loaded = true; f.version = '2.0'; f.queue = [];
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(s);
    fbq('set', 'autoConfig', false, PIXEL_ID); // page views only, no automatic reading of buttons or forms
    fbq('init', PIXEL_ID);
    fbq('track', 'PageView');
    const game = document.querySelector('.game-hero h1');
    if (game) fbq('track', 'ViewContent', { content_name: game.textContent });
  };
  const forget = () => {
    const host = location.hostname.replace(/^www\./, '');
    for (const name of ['_fbp', '_fbc']) for (const d of ['', `; domain=.${host}`]) document.cookie = `${name}=; max-age=0; path=/${d}`;
  };

  const box = document.createElement('section');
  box.className = 'consent';
  box.setAttribute('aria-label', 'Cookie choices');
  box.innerHTML = `<div class="wrap"><p>May we use Meta cookies to see if our ads work? The website works the same either way. <a href="${new URL('privacy/', root)}">Read more</a></p><div><button type="button" value="no">No thanks</button><button type="button" value="yes">Allow</button></div></div>`;
  box.addEventListener('click', e => {
    const v = e.target.value;
    if (!v) return;
    save(v);
    box.remove();
    if (v === 'yes') load();
    else { forget(); if (loaded) location.reload(); }
  });
  const ask = () => document.querySelector('footer').before(box);

  const again = document.createElement('button');
  again.type = 'button';
  again.textContent = 'Cookie choices';
  again.addEventListener('click', () => { ask(); box.querySelector('button').focus(); });
  document.querySelector('footer .wrap').append(again);

  if (read() === 'yes') load();
  else if (read() !== 'no') ask();
})();
