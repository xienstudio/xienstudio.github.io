// The hero's eyes smile by default, open and follow the mouse, and toggle on tap.
(() => {
  const face = document.getElementById('face'), pupils = document.getElementById('pupils');
  const hero = face.closest('.hero');
  hero.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const box = face.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - .5;
    const y = (e.clientY - box.top) / box.height - .65;
    const clamp = v => Math.max(-1, Math.min(1, v));
    face.classList.add('awake');
    pupils.style.transform = `translate(${clamp(x * 2) * 22}px, ${clamp(y * 2) * 30}px)`;
  });
  hero.addEventListener('pointerleave', () => face.classList.remove('awake'));
  face.addEventListener('pointerup', e => {
    if (e.pointerType === 'mouse') return;
    pupils.style.transform = '';
    const open = !face.dataset.open;
    // pointerleave follows a tap, so wait for it before changing the eyes
    setTimeout(() => { face.dataset.open = open ? '1' : ''; face.classList.toggle('awake', open); });
  });
})();
