import {initFilters} from './filters.js';
import {renderThumbnails} from './thumbnails.js';
import {openBigPicture} from './big-picture.js';

const picturesContainer = document.querySelector('.pictures');

const renderGallery = (pictures) => {
  picturesContainer.addEventListener('click', (evt) => {
    const thumbnail = evt.target.closest('[data-thumbnail-id]');
    if (!thumbnail) {
      return;
    }

    evt.preventDefault();
    const picture = pictures.find((item) => item.id === Number(thumbnail.dataset.thumbnailId));
    if (picture) {
      openBigPicture(picture);
    }
  });

  renderThumbnails(pictures, picturesContainer);
  initFilters(pictures, (photos) => renderThumbnails(photos, picturesContainer));
};

export {renderGallery};
