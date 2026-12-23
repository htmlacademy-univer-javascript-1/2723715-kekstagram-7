import {getPhotos} from './api.js';
import {renderGallery} from './gallery.js';
import {initUploadForm} from './form.js';
import {showLoadError} from './messages.js';

initUploadForm();
getPhotos().then(renderGallery).catch(showLoadError);
