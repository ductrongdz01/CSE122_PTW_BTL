import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { requireLogin } from '../firebase/auth.js';
import { getMovies, removeMovie, setRating, getRatings } from '../firebase/firestore.js';
import { createMovieCard } from '../components/movie-card.js';

renderNavbar();
renderFooter();

const movieList = document.getElementById('movie-list');
const message = document.getElementById('message');
const form = document.getElementById('rating-form');
const scoreInput = document.getElementById('rating-score');
const reviewInput = document.getElementById('rating-review');
const errorBox = document.getElementById('rating-error');
const modal = new bootstrap.Modal(document.getElementById('rating-modal'));

let currentUser = null;
let watchedMovies = [];   // phim đã xem
let ratings = {};         // điểm theo movieId
let editingMovie = null;  // phim đang được chấm

function showEmptyIfNeeded() {
  message.innerHTML = watchedMovies.length === 0
    ? '<div class="alert alert-info">Bạn chưa đánh dấu phim nào là đã xem. ' +
      '<a href="movies.html">Khám phá phim</a> nhé.</div>'
    : '';
}

// Vẽ lại toàn bộ danh sách
function render() {
  movieList.innerHTML = '';
  watchedMovies.forEach((saved) => {
    const card = createMovieCard({
      id: saved.id,
      title: saved.title,
      poster_path: saved.posterPath,
      release_date: saved.releaseDate
    });
    const body = card.querySelector('.card-body');
    const rated = ratings[saved.id];

    // Hiện điểm và nhận xét của người dùng (nếu đã chấm)
    if (rated) {
      const info = document.createElement('div');
      info.className = 'small mt-1';
      info.textContent = `Điểm của bạn: ${rated.rating}/10`;
      body.appendChild(info);
      if (rated.review) {
        const review = document.createElement('div');
        review.className = 'small text-secondary fst-italic';
        review.textContent = '"' + rated.review + '"';
        body.appendChild(review);
      }
    }

    const rateBtn = document.createElement('button');
    rateBtn.className = 'btn btn-sm btn-danger mt-2 w-100';
    rateBtn.textContent = rated ? 'Sửa điểm' : 'Chấm điểm';
    rateBtn.addEventListener('click', () => openModal(saved));

    const removeBtn = document.createElement('button');
    removeBtn.className = 'btn btn-sm btn-outline-secondary mt-2 w-100';
    removeBtn.textContent = 'Bỏ đã xem';
    removeBtn.addEventListener('click', () => removeWatched(saved));

    body.appendChild(rateBtn);
    body.appendChild(removeBtn);
    movieList.appendChild(card);
  });
  showEmptyIfNeeded();
}

function openModal(saved) {
  editingMovie = saved;
  document.getElementById('rating-title').textContent = saved.title;
  const old = ratings[saved.id];
  scoreInput.value = old ? old.rating : '';
  reviewInput.value = old ? old.review : '';
  errorBox.innerHTML = '';
  modal.show();
}

async function removeWatched(saved) {
  try {
    await removeMovie('watched', currentUser.uid, saved.id);
    watchedMovies = watchedMovies.filter((m) => m.id !== saved.id);
    render();
  } catch (error) {
    console.error(error);
    alert('Không xoá được, vui lòng thử lại.');
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const score = Number(scoreInput.value);
  const review = reviewInput.value.trim();

  // Kiểm tra dữ liệu đầu vào
  if (!Number.isInteger(score) || score < 1 || score > 10) {
    errorBox.innerHTML = '<div class="alert alert-warning">Điểm phải là số nguyên từ 1 đến 10.</div>';
    return;
  }

  try {
    await setRating(currentUser.uid, editingMovie.id, score, review);
    ratings[editingMovie.id] = { rating: score, review: review };
    modal.hide();
    render();
  } catch (error) {
    console.error(error);
    errorBox.innerHTML = '<div class="alert alert-danger">Không lưu được, vui lòng thử lại.</div>';
  }
});

requireLogin(async (user) => {
  currentUser = user;
  try {
    watchedMovies = await getMovies('watched', user.uid);
    ratings = await getRatings(user.uid);
    render();
  } catch (error) {
    console.error(error);
    message.innerHTML = '<div class="alert alert-danger">Không tải được danh sách.</div>';
  }
});