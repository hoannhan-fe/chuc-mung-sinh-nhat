(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let lastGlow = -Infinity;

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
    if (!event.target.closest('.trigger, #read, .wish-toggle')) return;
    if (event.timeStamp - lastGlow < 24) return;
    lastGlow = event.timeStamp;

    const glow = document.createElement('span');
    glow.setAttribute('aria-hidden', 'true');
    Object.assign(glow.style, {
      position: 'fixed', pointerEvents: 'none', zIndex: '20',
      left: (event.clientX - 13) + 'px', top: (event.clientY - 13) + 'px',
      width: '26px', height: '26px', borderRadius: '50%',
      background: 'radial-gradient(circle, #fff1db 0%, #ffb9cf88 24%, transparent 70%)'
    });
    document.body.append(glow);
    const fade = glow.animate([
      { opacity: .58, transform: 'scale(1)' },
      { opacity: 0, transform: 'scale(.35)' }
    ], { duration: 380, easing: 'ease-out', fill: 'forwards' });
    fade.onfinish = () => glow.remove();
  }, { passive: true });
})();
