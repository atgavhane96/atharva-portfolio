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
  worldquant: {
    title: 'WorldQuant Consultant',
    stack: ['Quantitative finance', 'WorldQuant BRAIN', 'Research'],
    paragraphs: [
      'I began consulting with WorldQuant during my first year of engineering, an important milestone in earning while studying.',
      'My research on BRAIN involves exploring financial datasets, developing hypotheses for quantitative signals and reviewing simulation results. I compare data coverage and check the evidence before drawing conclusions.',
      'I earned the Quantitative Finance Starter Level certificate in WorldQuant BRAIN. My research notes also include a China and U.S. dataset comparison.'
    ],
    links: []
  },
  suraksha: {
    title: 'Suraksha AR',
    stack: ['Unity', 'Google ARCore', 'SQLite'],
    paragraphs: [
      'Suraksha AR is a Smart India Hackathon project exploring how augmented reality can make mining safety training more interactive.',
      'The problem is that real mining hazards can be difficult to demonstrate safely. The concept gives learners a simulated setting in which to recognize hazards and practise responses.',
      'Unity provides the interactive 3D environment. Google ARCore supports placing digital content in a real-world view, while SQLite provides lightweight local data storage.',
      'The project connects 3D interaction, mobile augmented reality and local data storage in a safety-training concept.'
    ],
    links: []
  },
  mcp: {
    title: 'MCP for Beginners',
    stack: ['Git', 'GitHub', 'Documentation'],
    paragraphs: [
      'I contributed five pull requests to the Microsoft MCP for Beginners course repository through the Newton School of Technology project.',
      'The contributions cover documentation, a runtime check, a calculator example, a UI fix and navigation links. Each change was submitted separately for review.',
      'This work gave me practice reading an existing codebase, making focused changes and documenting them for reviewers.'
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
    stack: ['FFmpeg', 'qrencode', 'Command line'],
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
    if (brief.stack) {
      const stack = document.createElement('div');
      stack.className = 'tech-stack dialog-stack';
      brief.stack.forEach(name => {
        const chip = document.createElement('span');
        chip.textContent = name;
        stack.append(chip);
      });
      body.append(stack);
    }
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

// Add gentle depth to artwork on devices with a fine pointer.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('[data-tilt]').forEach(surface => {
  function resetTilt() {
    surface.style.removeProperty('--tilt-x');
    surface.style.removeProperty('--tilt-y');
  }
  surface.addEventListener('pointermove', event => {
    if (motionPreference.matches || !finePointer.matches) return;
    const bounds = surface.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    surface.style.setProperty('--tilt-x', (-y * 7).toFixed(2) + 'deg');
    surface.style.setProperty('--tilt-y', (x * 9).toFixed(2) + 'deg');
  });
  surface.addEventListener('pointerleave', resetTilt);
  surface.addEventListener('pointercancel', resetTilt);
});
