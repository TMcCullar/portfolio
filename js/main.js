// Save the visitor's theme preference locally, not on a server.
const themeButton = document.querySelector('#theme');
function applyTheme(light) {
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  themeButton.textContent = light ? 'Dark mode' : 'Light mode';
  themeButton.setAttribute('aria-pressed', String(light));
}
if (themeButton) {
  let light = false;
  try { light = localStorage.getItem('portfolio-theme') === 'light'; } catch {}
  applyTheme(light);
  themeButton.addEventListener('click', () => {
    light = !light; applyTheme(light);
    try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch {}
  });
}
// Filter project cards using their data-category attributes.
const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  cards.forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && !card.dataset.category.split(' ').includes(button.dataset.filter);
    if (!card.hidden) count++;
  });
  document.querySelector('#empty').hidden = count !== 0;
}));