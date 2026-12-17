const burgerButton = document.querySelector('.header__burger');
const navigation = document.querySelector('.header__nav');

burgerButton.addEventListener('click', () => {
  navigation.classList.toggle('header__nav--open');

  const isMenuOpen = navigation.classList.contains('header__nav--open');
  burgerButton.setAttribute('aria-expanded', isMenuOpen);
});

const filters = document.querySelectorAll('.filter');
const items = document.querySelectorAll('.item');

filters.forEach((filter) => {
  filter.addEventListener('click', () => {
    const selectedCategory = filter.dataset.filter;

    filters.forEach((button) => {
      button.classList.remove('filter--active');
    });

    filter.classList.add('filter--active');

    items.forEach((item) => {
      const itemCategory = item.dataset.category;

      if (selectedCategory === 'all' || selectedCategory === itemCategory) {
        item.hidden = false;
      } else {
        item.hidden = true;
      }
    });
  });
});