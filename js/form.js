import {sendPhoto} from './api.js';
import {showMessage} from './messages.js';
import {isEscapeKey} from './util.js';
import {resetScale, initScale} from './scale.js';
import {resetEffects, initEffects} from './effects.js';

const MAX_HASHTAG_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const VALID_HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;

const ErrorText = {
  INVALID_COUNT: `Максимум ${MAX_HASHTAG_COUNT} хэш-тегов`,
  NOT_UNIQUE: 'Хэш-теги не должны повторяться',
  INVALID_PATTERN: 'Неправильный хэш-тег',
  INVALID_COMMENT: `Длина комментария не может превышать ${MAX_COMMENT_LENGTH} символов`,
};

const formElement = document.querySelector('.img-upload__form');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const cancelButtonElement = formElement.querySelector('#upload-cancel');
const fileFieldElement = formElement.querySelector('#upload-file');
const hashtagFieldElement = formElement.querySelector('.text__hashtags');
const commentFieldElement = formElement.querySelector('.text__description');

const submitButton = formElement.querySelector('#upload-submit');
const preview = formElement.querySelector('.img-upload__preview img');
const originalSource = preview.src;
const previews = formElement.querySelectorAll('.effects__preview');
let imageUrl;

const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__field-wrapper--error',
});

const normalizeTags = (tagString) => tagString
  .trim()
  .split(' ')
  .filter((tag) => Boolean(tag.length));

const hasValidTags = (value) => normalizeTags(value).every((tag) => VALID_HASHTAG_REGEX.test(tag));

const hasValidCount = (value) => normalizeTags(value).length <= MAX_HASHTAG_COUNT;

const hasUniqueTags = (value) => {
  const lowerCaseTags = normalizeTags(value).map((tag) => tag.toLowerCase());
  return lowerCaseTags.length === new Set(lowerCaseTags).size;
};

const hasValidComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(hashtagFieldElement, hasValidCount, ErrorText.INVALID_COUNT, 3, true);
pristine.addValidator(hashtagFieldElement, hasUniqueTags, ErrorText.NOT_UNIQUE, 2, true);
pristine.addValidator(hashtagFieldElement, hasValidTags, ErrorText.INVALID_PATTERN, 1, true);
pristine.addValidator(commentFieldElement, hasValidComment, ErrorText.INVALID_COMMENT);

const isTextFieldFocused = () =>
  document.activeElement === hashtagFieldElement ||
  document.activeElement === commentFieldElement;

const closeUploadModal = () => {
  if (submitButton.disabled) {
    return;
  }
  formElement.reset();
  preview.src = originalSource;
  previews.forEach((element) => {
    element.style.backgroundImage = '';
  });
  URL.revokeObjectURL(imageUrl);
  resetScale();
  resetEffects();
  pristine.reset();
  overlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt) && !isTextFieldFocused()) {
    evt.preventDefault();
    closeUploadModal();
  }
}

const openUploadModal = () => {
  overlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

const onFileInputChange = () => {
  const file = fileFieldElement.files[0];
  if (!file) {
    return;
  }
  if (!/\.(png|jpe?g|gif|webp)$/i.test(file.name)) {
    fileFieldElement.value = '';
    showMessage('error');
    return;
  }
  imageUrl = URL.createObjectURL(file);
  preview.src = imageUrl;
  previews.forEach((element) => {
    element.style.backgroundImage = `url("${imageUrl}")`;
  });
  openUploadModal();
};

const onCancelButtonClick = () => {
  closeUploadModal();
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();
  if (submitButton.disabled || !pristine.validate()) {
    return;
  }
  submitButton.disabled = true;
  try {
    await sendPhoto(new FormData(formElement));
  } catch (error) {
    showMessage('error');
    return;
  } finally {
    submitButton.disabled = false;
  }
  closeUploadModal();
  showMessage('success');
};

const initUploadForm = () => {
  initScale();
  initEffects();
  fileFieldElement.addEventListener('change', onFileInputChange);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  formElement.addEventListener('submit', onFormSubmit);
};

export {initUploadForm};
