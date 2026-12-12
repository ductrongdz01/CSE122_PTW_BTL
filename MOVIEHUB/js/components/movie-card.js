import { IMAGE_URL } from '../api/tmdb-api.js';

export function createMovieCard(movie) {
  const poster = movie.poster_path
    ? IMAGE_URL + movie.poster_path
    : 'assets/images/no_image.jpg';
  const year = movie.release_date ? movie.release_date.slice(0, 4) : 'N/A';
  const rating = movie.vote_average ? ' · ⭐ ' + movie.vote_average.toFixed(1) : '';

  const col = document.createElement('div');
  col.className = 'col-6 col-md-4 col-lg-3 col-xl-2 mb-4';
  col.innerHTML = `
    <div class="card movie-card h-100">
      <a href="movie-detail.html?id=${movie.id}">
        <img class="card-img-top" alt="">
      </a>
      <div class="card-body p-2">
        <h6 class="card-title mb-1"></h6>
        <small class="text-secondary">${year}${rating}</small>
      </div>
    </div>`;

  // Gán bằng textContent / thuộc tính để tránh chèn HTML từ dữ liệu ngoài
  col.querySelector('img').src = poster;
  col.querySelector('img').alt = movie.title;
  col.querySelector('.card-title').textContent = movie.title;
  return col;
}