const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const request = async (path, options) => {
  const response = await fetch(BASE_URL + path, options);
  if (!response.ok) {
    throw new Error('Ошибка запроса');
  }
  return response;
};

const getPhotos = async () => (await request('/data')).json();
const sendPhoto = (body) => request('', {method: 'POST', body});

export {getPhotos, sendPhoto};
