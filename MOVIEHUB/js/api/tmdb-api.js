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

export function fetchGenres() {
  return callTmdb('/genre/movie/list');
}

export function searchMovies(query, page = 1, year = '') {
  const params = { query, page };
  if (year) params.primary_release_year = year;
  return callTmdb('/search/movie', params);
}

export function discoverMovies(genreId = '', year = '', page = 1) {
  const params = { page, sort_by: 'popularity.desc' };
  if (genreId) params.with_genres = genreId;
  if (year) params.primary_release_year = year;
  return callTmdb('/discover/movie', params);
}

export function fetchMovieDetails(id) {
  return callTmdb(`/movie/${id}`);
}

export function fetchCredits(id) {
  return callTmdb(`/movie/${id}/credits`);
}

// Trailer thường chỉ có bản tiếng Anh nên đổi ngôn ngữ cho riêng hàm này
export function fetchVideos(id) {
  return callTmdb(`/movie/${id}/videos`, { language: 'en-US' });
}