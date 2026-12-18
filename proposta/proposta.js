(() => {
  const bar = document.querySelector('.compare');
  const tabs = [...bar.querySelectorAll('[role="tab"]')];
  const nextSection = document.getElementById('cruzeiros');
  const header = document.querySelector('.site-header');

  function select(tab) {
    const position = window.scrollY;
    const previousTop = nextSection.getBoundingClientRect().top;
    const readingBelow = previousTop <= header.getBoundingClientRect().bottom;
    for (const item of tabs) {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    }
    tab.focus({ preventScroll: true });
    const list = tab.parentElement;
    const bounds = tab.getBoundingClientRect();
    if (bounds.left < 0) list.scrollLeft += bounds.left;
    if (bounds.right > list.clientWidth) list.scrollLeft += bounds.right - list.clientWidth;

    // Preserve the visible section when the new hero has a different height.
    const offset = readingBelow ? nextSection.getBoundingClientRect().top - previousTop : 0;
    window.scrollTo({ top: position + offset, behavior: 'instant' });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      const targets = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      };
      if (!Object.hasOwn(targets, event.key)) return;
      event.preventDefault();
      select(tabs[targets[event.key]]);
    });
  });

  bar.hidden = false;
  document.documentElement.classList.add('comparing');
})();
