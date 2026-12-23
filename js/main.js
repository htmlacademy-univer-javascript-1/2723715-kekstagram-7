import {getPhotos} from './api.js';
import {renderGallery} from './gallery.js';
import {initUploadForm} from './form.js';
import {showLoadError} from './messages.js';

const loadGallery = async () => {
  let photos;
  try {
    photos = await getPhotos();
  } catch (error) {
    showLoadError(loadGallery);
    return;
  }
  renderGallery(photos);
};

initUploadForm();
loadGallery();
