import {initFilters} from './filters.js';
import {renderThumbnails} from './thumbnails.js';

const picturesContainer = document.querySelector('.pictures');

const renderGallery = (pictures) => {
  renderThumbnails(pictures, picturesContainer);
  initFilters(pictures, (photos) => renderThumbnails(photos, picturesContainer));
};

export {renderGallery};
