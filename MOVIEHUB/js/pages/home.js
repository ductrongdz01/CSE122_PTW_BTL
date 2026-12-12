import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { fetchTrending } from '../api/tmdb-api.js';
import { createMovieCard } from '../components/movie-card.js';

renderNavbar();
renderFooter();

async function showTrending() {
  const list = document.getElementById('movie-list');
  const message = document.getElementById('message');
  try {
    const data = await fetchTrending();
    data.results.forEach((movie) => {
      list.appendChild(createMovieCard(movie));
    });
  } catch (error) {
    message.innerHTML =
      '<div class="alert alert-danger">Không tải được danh sách phim. Vui lòng thử lại.</div>';
    console.error(error);
  }
}

showTrending();