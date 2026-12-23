{
  const top = document.querySelector('.top');
  const mb = document.querySelector('.menu-btn');
  const closeMenu = () => { top.classList.remove('open'); mb.setAttribute('aria-expanded', false); };
  if (mb) {
    mb.addEventListener('click', () => {
      const o = top.classList.toggle('open');
      mb.setAttribute('aria-expanded', o);
      mb.setAttribute('aria-label', o ? 'Close menu' : 'Menu');
    });
    document.addEventListener('click', e => { if (top.classList.contains('open') && !top.contains(e.target)) { closeMenu(); mb.setAttribute('aria-label', 'Menu'); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && top.classList.contains('open')) { closeMenu(); mb.setAttribute('aria-label', 'Menu'); mb.focus(); } });
  }
  const dd = document.querySelector('.dd');
  if (dd) {
    const b = dd.querySelector('button');
    b.addEventListener('click', () => {
      const o = dd.classList.toggle('open');
      b.setAttribute('aria-expanded', o);
    });
    document.addEventListener('click', e => { if (!dd.contains(e.target)) { dd.classList.remove('open'); b.setAttribute('aria-expanded', false); } });
  }
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // image fallback: show a labelled frame if an image can't load
  const fail = img => img.closest('.m') && img.closest('.m').classList.add('ph');
  document.querySelectorAll('.m img').forEach(img => {
    if (img.complete && img.naturalWidth === 0 && img.src) fail(img);
    img.addEventListener('error', () => fail(img));
  });

  // lightbox: doodles and case-study images open large
  const targets = [...document.querySelectorAll('.doodles button img, .doodles2 button img, .cs .m img')];
  if (targets.length) {
    const lb = document.createElement('dialog');
    lb.className = 'lb'; lb.setAttribute('aria-label', 'Image');
    lb.innerHTML = '<button class="x" aria-label="Close">\u00d7</button><img alt="">';
    document.body.appendChild(lb);
    const big = lb.querySelector('img');
    targets.forEach(img => {
      const opener = img.closest('button') || img;
      if (opener === img) { img.tabIndex = 0; img.setAttribute('role', 'button'); img.classList.add('zoom'); }
      const open = () => {
        if (img.closest('.m') && img.closest('.m').classList.contains('ph')) return;
        big.src = img.dataset.full || img.src; big.alt = img.alt;
        try { lb.showModal(); } catch (e) {}
      };
      opener.addEventListener('click', open);
      if (opener === img) img.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('x')) lb.close(); });
  }
}
