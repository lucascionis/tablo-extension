const demo = document.querySelector('.demo');
const caption = demo.querySelector('.demo-caption');
const buttons = demo.querySelectorAll('button[data-action]');
const captions = {
  workspace: 'Sei schede di esempio, anche da finestre diverse.',
  groups: 'Le schede dello stesso sito si raccolgono in una pila.',
  saved: 'Le pagine salvate restano a portata di mano.'
};

for (const button of buttons) {
  button.addEventListener('click', () => {
    const view = button.dataset.action;
    if (view === demo.dataset.view) return;

    demo.dataset.view = view;
    caption.textContent = captions[view];
    for (const control of buttons) {
      control.setAttribute('aria-pressed', String(control === button));
    }
  });
}
