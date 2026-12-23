import {isEscapeKey} from './util.js';

const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.firstElementChild.cloneNode(true);
  const closeMessage = () => {
    document.removeEventListener('keydown', onMessageKeydown, true);
    message.remove();
  };

  function onMessageKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target.closest('button')) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onMessageKeydown, true);
  document.body.append(message);
  message.querySelector('button').focus();
};

const showLoadError = (retry) => {
  const alert = document.createElement('p');
  alert.setAttribute('role', 'alert');
  alert.textContent = 'Не удалось загрузить фотографии. ';
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Повторить загрузку';
  button.addEventListener('click', () => {
    alert.remove();
    retry();
  }, {once: true});
  alert.append(button);
  alert.style.cssText = 'background:#962d35;color:white;padding:16px;text-align:center';
  document.body.prepend(alert);
};

export {showMessage, showLoadError};
