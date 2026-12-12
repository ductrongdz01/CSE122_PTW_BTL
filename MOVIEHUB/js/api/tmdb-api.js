const TMDB_API_KEY = 'e6a141a31a2f124370ba9cdada379c52';
const BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

// Hàm gọi chung: thêm key và ngôn ngữ tiếng Việt vào mọi yêu cầu
async function callTmdb(path, params = {}) {
  const query = new URLSearchParams({
    api_key: TMDB_API_KEY,
    language: 'vi-VN',
    ...params
  });
  const response = await fetch(`${BASE_URL}${path}?${query}`);
  if (!response.ok) {
    throw new Error('TMDb trả về lỗi ' + response.status);
  }
  return response.json();
}

export function fetchTrending() {
  return callTmdb('/trending/movie/day');
}