const isEscapeKey = (evt) => evt.key === 'Escape';

const debounce = (callback, delay) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => callback(...args), delay);
  };
};

export {isEscapeKey, debounce};
