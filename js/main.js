import {createPhotos} from './data.js';
import {renderGallery} from './gallery.js';
import {initUploadForm} from './form.js';

renderGallery(createPhotos());
initUploadForm();
