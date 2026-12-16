const tabList = document.querySelector('[role="tablist"]');
const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));
const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

function selectTab(index) {
  tabs.forEach((tab, position) => {
    const selected = position === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    panels[position].hidden = !selected;
  });
}

tabs.forEach((tab, index) => {
  panels[index].setAttribute('role', 'tabpanel');
  panels[index].tabIndex = 0;
  tab.addEventListener('click', () => selectTab(index));
  tab.addEventListener('keydown', event => {
    const positions = {
      ArrowLeft: (index + tabs.length - 1) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    };
    if (!Object.hasOwn(positions, event.key)) return;

    event.preventDefault();
    const next = positions[event.key];
    selectTab(next);
    tabs[next].focus();
  });
});

document.querySelectorAll('[data-demo]').forEach(button => {
  button.addEventListener('click', () => {
    const message = button.closest('.proposal').querySelector('[role="status"]');
    message.textContent = 'Esta chamada é demonstrativa. Nenhum atendimento foi iniciado.';
  });
});

selectTab(0);
tabList.hidden = false;
