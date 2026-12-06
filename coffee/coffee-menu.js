const menuSearch = document.querySelector('#menu-search');
const searchResult = document.querySelector('#search-result');
const menuGroups = [...document.querySelector('.menu-grid').children].map(group => ({
  group,
  items: [...group.querySelectorAll('dl > div')]
}));
menuSearch.parentElement.hidden = false;

function filterMenu() {
  const query = menuSearch.value.trim().toLocaleLowerCase('ru');
  let total = 0;
  for (const { group, items } of menuGroups) {
    let visible = 0;
    for (const item of items) {
      item.hidden = !item.textContent.toLocaleLowerCase('ru').includes(query);
      if (!item.hidden) visible++;
    }
    group.hidden = visible === 0;
    total += visible;
  }
  searchResult.textContent = total ? `Найдено позиций: ${total}` : 'По этому запросу ничего нет.';
  searchResult.hidden = !query;
}

menuSearch.addEventListener('input', filterMenu);
document.querySelector('.menu-categories').addEventListener('click', event => {
  if (!event.target.closest('a') || !menuSearch.value) return;
  menuSearch.value = '';
  filterMenu();
});
