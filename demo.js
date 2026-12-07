const demo = document.querySelector('.demo');
const caption = demo.querySelector('.demo-caption');
const address = demo.querySelector('.address-value');
const workspaceAddress = address.textContent;
const viewButtons = demo.querySelectorAll('button[data-action]');
const groupButton = demo.querySelector('.group-toggle');
const cards = [...demo.querySelectorAll('.tab-card')];
const cardLinks = demo.querySelectorAll('.card-link');
const captions = {
  workspace: 'Tocca una scheda per vederne l’URL o usa il segnalibro per salvarla.',
  groups: 'Le schede dello stesso sito si raccolgono in una pila.',
  saved: 'Qui ritrovi le pagine aggiunte col segnalibro, anche dopo aver chiuso le schede.'
};

function showAddress(selectedLink) {
  for (const link of cardLinks) {
    link.setAttribute('aria-pressed', String(link === selectedLink));
  }
  address.textContent = selectedLink
    ? `https://${selectedLink.querySelector('.example-url').textContent}`
    : workspaceAddress;
}

function selectView(view) {
  if (view === demo.dataset.view) return;

  const showingSaved = view === 'saved';
  const area = showingSaved ? 'saved' : 'workspace';
  const savedCards = cards.filter(card => card.hasAttribute('data-saved'));
  savedCards.forEach((card, index) => {
    card.style.setProperty('--saved-column', index % 3);
    card.style.setProperty('--saved-row', Math.floor(index / 3));
  });

  demo.dataset.view = view;
  caption.textContent = captions[view];
  showAddress(null);
  for (const card of cards) {
    card.inert = showingSaved && !card.hasAttribute('data-saved');
    card.querySelector('.bookmark').inert = showingSaved;
  }
  for (const button of viewButtons) {
    const action = button.dataset.action;
    button.setAttribute('aria-pressed', String(action === area || action === view));
  }
  groupButton.disabled = showingSaved;
}

for (const card of cards) {
  const link = card.querySelector('.card-link');
  const bookmark = card.querySelector('.bookmark');
  const title = card.querySelector('strong').textContent;

  link.addEventListener('click', () => {
    showAddress(link.getAttribute('aria-pressed') === 'true' ? null : link);
  });
  bookmark.addEventListener('click', () => {
    if (card.hasAttribute('data-saved')) return;

    card.setAttribute('data-saved', '');
    bookmark.setAttribute('aria-disabled', 'true');
    bookmark.setAttribute('aria-label', `Pagina già salvata · ${title}`);
    caption.textContent = `«${title}» è in Salvate. La scheda è ancora aperta.`;
  });
}

for (const button of viewButtons) {
  button.addEventListener('click', () => {
    const view = button.dataset.action;
    selectView(demo.dataset.view === 'groups' && view === 'groups' ? 'workspace' : view);
  });
}

document.querySelector('#try-demo').addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  selectView('workspace');
  showAddress(cardLinks[0]);
  cardLinks[0].focus({ preventScroll: true });
  demo.scrollIntoView({ block: 'nearest' });
});
