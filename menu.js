// LISTAHAN NG GAMES: magdagdag lang ng isang linya rito para lumabas ang bagong game sa menu ng lahat ng page.
// folder = pangalan ng folder ng game (may index.html at icon.png)
const GAMES = [
  { name: 'Kurakot Run', folder: 'kurakotrun' },
  { name: 'Kurakot Wars', folder: 'kurakotwars' },
  { name: 'Biyahe', folder: 'biyahe' },
  { name: 'Harurot', folder: 'harurot' },
  { name: 'Life of Zero', folder: 'lifeofzero' },
];

// Opens under "Games" on mouse hover, keyboard focus, or tap. Without JavaScript, "Games" is still a normal link.
(() => {
  const root = new URL('.', document.currentScript.src);
  const link = document.querySelector('.top nav a[href$="#games"]');
  const menu = document.createElement('div'), list = document.createElement('ul');
  menu.className = 'menu';
  list.id = 'games-menu';
  link.replaceWith(menu);
  menu.append(link, list);
  link.setAttribute('aria-controls', list.id);

  const add = (name, href, icon) => {
    const li = document.createElement('li'), a = document.createElement('a');
    a.href = href;
    if (icon) {
      const img = new Image(40, 40);
      img.src = icon;
      img.alt = '';
      a.append(img);
    }
    a.append(name);
    if (a.href === location.href.split('#')[0]) a.setAttribute('aria-current', 'page');
    li.append(a);
    list.append(li);
  };
  for (const g of GAMES) add(g.name, new URL(g.folder + '/', root).href, new URL(g.folder + '/icon.png', root).href);
  add('All games', link.href);

  const show = open => { menu.classList.toggle('is-open', open); link.setAttribute('aria-expanded', open); };
  const isOpen = () => menu.classList.contains('is-open');
  show(false);

  let touch = false, wasOpen = false;
  menu.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(true); });
  menu.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(false); });
  menu.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) show(true); });
  menu.addEventListener('focusout', e => { if (e.relatedTarget && !menu.contains(e.relatedTarget)) show(false); });
  link.addEventListener('pointerdown', e => { touch = e.pointerType !== 'mouse'; wasOpen = isOpen(); });
  link.addEventListener('keydown', () => { touch = false; });
  link.addEventListener('click', e => {
    if (touch) { e.preventDefault(); show(!wasOpen); } else show(false);
  });
  list.addEventListener('click', () => show(false));
  document.addEventListener('pointerdown', e => { if (!menu.contains(e.target)) show(false); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !isOpen()) return;
    if (menu.contains(document.activeElement)) link.focus();
    show(false);
  });
})();
