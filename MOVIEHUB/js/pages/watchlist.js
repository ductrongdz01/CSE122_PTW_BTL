import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { requireLogin } from '../firebase/auth.js';
import { getMovies, removeMovie } from '../firebase/firestore.js';
import { createMovieCard } from '../components/movie-card.js';

renderNavbar();
renderFooter();

const movieList = document.getElementById('movie-list');
const message = document.getElementById('message');

// Đổi dữ liệu Firestore về dạng giống TMDb để dùng lại createMovieCard
function toCardData(saved) {
  return {
    id: saved.id,
    title: saved.title,
    poster_path: saved.posterPath,
    release_date: saved.releaseDate
  };
}

function showEmptyIfNeeded() {
  if (movieList.children.length === 0) {
    message.innerHTML =
      '<div class="alert alert-info">Watchlist của bạn đang trống. ' +
      '<a href="movies.html">Khám phá phim</a> để thêm nhé.</div>';
  }
}

requireLogin(async (user) => {
  movieList.innerHTML = '';
  message.innerHTML = '';
  try {
    const movies = await getMovies('watchlist', user.uid);
    movies.forEach((saved) => {
      const card = createMovieCard(toCardData(saved));
      const btn = document.createElement('button');
      btn.className = 'btn btn-sm btn-outline-danger mt-2 w-100';
      btn.textContent = 'Xoá khỏi Watchlist';
      btn.addEventListener('click', async () => {
        try {
          await removeMovie('watchlist', user.uid, saved.id);
          card.remove();
          showEmptyIfNeeded();
        } catch (error) {
          console.error(error);
          alert('Không xoá được, vui lòng thử lại.');
        }
      });
      card.querySelector('.card-body').appendChild(btn);
      movieList.appendChild(card);
    });
    showEmptyIfNeeded();
  } catch (error) {
    console.error(error);
    message.innerHTML = '<div class="alert alert-danger">Không tải được Watchlist.</div>';
  }
});