(() => {
  const envelope = document.getElementById('envelope');
  const letter = document.getElementById('letter');
  const stage = document.querySelector('.stage');

  // Twinkling string lights
  const lights = document.getElementById('lights');
  const bulbCount = Math.max(12, Math.floor(window.innerWidth / 55));
  for (let i = 0; i < bulbCount; i++) {
    const b = document.createElement('span');
    b.className = 'bulb';
    lights.appendChild(b);
  }

  // Falling snow in white, pink and gold
  const snow = document.getElementById('snow');
  const colors = ['#ffffff', '#ffffff', '#bfe3c6', '#f3d98a'];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const flakes = reduce ? 0 : 45;
  for (let i = 0; i < flakes; i++) {
    const f = document.createElement('span');
    const size = 3 + Math.random() * 6;
    f.className = 'flake';
    f.style.cssText = `
      left:${Math.random() * 100}%;
      width:${size}px;height:${size}px;
      background:${colors[Math.floor(Math.random() * colors.length)]};
      --drift:${(Math.random() - 0.5) * 120}px;
      animation-duration:${7 + Math.random() * 9}s;
      animation-delay:${-Math.random() * 16}s;
    `;
    snow.appendChild(f);
  }

  // Open / close the letter (timings match the CSS transitions)
  let busy = false;
  letter.addEventListener('click', event => event.stopPropagation());

  envelope.addEventListener('click', () => {
    if (busy) return;
    busy = true;
    const isOpen = envelope.classList.contains('open');

    if (!isOpen) {
      // 1) flap opens, 2) letter slides up, 3) letter lifts out and the message appears
      envelope.classList.add('open');
      envelope.setAttribute('aria-expanded', 'true');
      envelope.setAttribute('aria-label', 'Close the letter');
      setTimeout(() => {
        envelope.classList.add('reading');
        stage.classList.add('reading');
      }, 1500);
      setTimeout(() => (busy = false), 3600);
    } else {
      // 1) message fades and letter shrinks, 2) letter slides back in, 3) flap closes, seal returns
      letter.scrollTop = 0;
      envelope.classList.remove('reading');
      stage.classList.remove('reading');
      setTimeout(() => {
        envelope.classList.remove('open');
        envelope.setAttribute('aria-expanded', 'false');
        envelope.setAttribute('aria-label', 'Open the letter');
      }, 1000);
      setTimeout(() => (busy = false), 3200);
    }
  });
})();
