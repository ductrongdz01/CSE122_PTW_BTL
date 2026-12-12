import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { fetchGenres, searchMovies, discoverMovies } from '../api/tmdb-api.js';
import { createMovieCard } from '../components/movie-card.js';

renderNavbar();
renderFooter();

const searchInput = document.getElementById('search-input');
const genreSelect = document.getElementById('genre-select');
const yearSelect = document.getElementById('year-select');
const movieList = document.getElementById('movie-list');
const message = document.getElementById('message');
const loadMoreBtn = document.getElementById('load-more');

let currentPage = 1;
let totalPages = 1;

// Điền danh sách năm (từ năm hiện tại về 1980)
function fillYears() {
  const thisYear = new Date().getFullYear();
  for (let y = thisYear; y >= 1980; y--) {
    yearSelect.innerHTML += `<option value="${y}">${y}</option>`;
  }
}

// Điền danh sách thể loại từ TMDb
async function fillGenres() {
  try {
    const data = await fetchGenres();
    data.genres.forEach((g) => {
      const option = document.createElement('option');
      option.value = g.id;
      option.textContent = g.name;
      genreSelect.appendChild(option);
    });
  } catch (error) {
    console.error(error);
  }
}

// Tải phim theo bộ lọc hiện tại. reset = true: bắt đầu lại từ trang 1
async function loadMovies(reset) {
  if (reset) {
    currentPage = 1;
    movieList.innerHTML = '';
  }
  message.innerHTML = '';

  const query = searchInput.value.trim();
  const genreId = genreSelect.value;
  const year = yearSelect.value;

  try {
    let data;
    if (query) {
      data = await searchMovies(query, currentPage, year);
      // API tìm kiếm không lọc được thể loại, nên lọc tiếp ở đây
      if (genreId) {
        data.results = data.results.filter((m) =>
          m.genre_ids.includes(Number(genreId)));
      }
    } else {
      data = await discoverMovies(genreId, year, currentPage);
    }

    totalPages = data.total_pages;
    data.results.forEach((movie) => movieList.appendChild(createMovieCard(movie)));

    if (movieList.children.length === 0) {
      message.innerHTML = '<div class="alert alert-info">Không tìm thấy phim phù hợp.</div>';
    }
    loadMoreBtn.classList.toggle('d-none', currentPage >= totalPages);
  } catch (error) {
    message.innerHTML =
      '<div class="alert alert-danger">Không tải được danh sách phim. Vui lòng thử lại.</div>';
    console.error(error);
  }
}

// Debounce: đợi người dùng ngừng gõ 500ms mới gọi API
let timer;
searchInput.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(() => loadMovies(true), 500);
});
genreSelect.addEventListener('change', () => loadMovies(true));
yearSelect.addEventListener('change', () => loadMovies(true));
loadMoreBtn.addEventListener('click', () => {
  currentPage++;
  loadMovies(false);
});

fillYears();
fillGenres();
loadMovies(true);