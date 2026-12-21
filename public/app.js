const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');

function closeMenu() {
  navigation.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
}
menuButton.addEventListener('click', () => {
  const open = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

const filters = [...document.querySelectorAll('.filter')];
const rows = [...document.querySelectorAll('.repo-row')];
const search = document.querySelector('#repo-search');
let selectedFilter = 'all';
function updateRepositories() {
  const query = search.value.trim().toLowerCase();
  let count = 0;
  rows.forEach(row => {
    const matches = (selectedFilter === 'all' || row.dataset.kind === selectedFilter)
      && row.textContent.toLowerCase().includes(query);
    row.hidden = !matches;
    if (matches) count += 1;
  });
  document.querySelector('#empty-state').hidden = count !== 0;
  document.querySelector('#repo-count').textContent = 'Showing ' + count + ' ' + (count === 1 ? 'repository' : 'repositories');
}
filters.forEach(button => button.addEventListener('click', () => {
  selectedFilter = button.dataset.filter;
  filters.forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  updateRepositories();
}));
search.addEventListener('input', updateRepositories);

const briefs = {
  suraksha: {
    title: 'Suraksha AR',
    paragraphs: [
      'A Smart India Hackathon project exploring augmented reality for mining safety training.',
      'The concept lets learners practise responding to hazardous situations in a simulated environment.'
    ],
    links: []
  },
  mcp: {
    title: 'MCP for Beginners',
    paragraphs: [
      'Five contributions to the course repository cover documentation, a runtime check, a calculator example, a UI fix and navigation links.',
      'The pull requests are available below for review.'
    ],
    links: [
      ['PR #30 · F1', 'https://github.com/nst-org/microsoft-mcp-for-beginners/pull/30'],
      ['PR #31 · F2', 'https://github.com/nst-org/microsoft-mcp-for-beginners/pull/31'],
      ['PR #27 · F3', 'https://github.com/nst-org/microsoft-mcp-for-beginners/pull/27'],
      ['PR #28 · F4', 'https://github.com/nst-org/microsoft-mcp-for-beginners/pull/28'],
      ['PR #29 · F5', 'https://github.com/nst-org/microsoft-mcp-for-beginners/pull/29']
    ]
  },
  tools: {
    title: 'FFmpeg & QR tools',
    paragraphs: [
      'A command line learning exercise using FFmpeg for media conversion and qrencode for generating QR codes.',
      'The repository records commands, outputs and the setup issues encountered along the way.'
    ],
    links: [['View lec-13 on GitHub', 'https://github.com/atgavhane96/lec-13']]
  }
};
const dialog = document.querySelector('#project-dialog');
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => {
    const brief = briefs[button.dataset.project];
    document.querySelector('#dialog-title').textContent = brief.title;
    const body = document.querySelector('#dialog-body');
    body.replaceChildren();
    brief.paragraphs.forEach(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      body.append(paragraph);
    });
    if (brief.links.length) {
      const list = document.createElement('ul');
      brief.links.forEach(([label, url]) => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = url;
        link.textContent = label;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        item.append(link);
        list.append(item);
      });
      body.append(list);
    }
    dialog.showModal();
  });
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
