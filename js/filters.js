import {debounce} from './util.js';

const RANDOM_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';
const filters = document.querySelector('.img-filters');

const getRandomPhotos = (photos) => {
  const pool = photos.slice();
  const result = [];
  while (pool.length && result.length < RANDOM_COUNT) {
    const index = Math.floor(Math.random() * pool.length);
    result.push(pool.splice(index, 1)[0]);
  }
  return result;
};

const initFilters = (photos, render) => {
  const update = debounce((id) => {
    switch (id) {
      case 'filter-random':
        render(getRandomPhotos(photos));
        break;
      case 'filter-discussed':
        render(photos.slice().sort((a, b) => b.comments.length - a.comments.length));
        break;
      default:
        render(photos);
    }
  }, RENDER_DELAY);

  filters.classList.remove('img-filters--inactive');
  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (button) {
      filters.querySelector(`.${ACTIVE_CLASS}`).classList.remove(ACTIVE_CLASS);
      button.classList.add(ACTIVE_CLASS);
      update(button.id);
    }
  });
};

export {initFilters};
