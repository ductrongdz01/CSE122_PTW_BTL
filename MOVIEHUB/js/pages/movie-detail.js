import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { fetchMovieDetails, fetchCredits, fetchVideos, IMAGE_URL }
  from '../api/tmdb-api.js';
import { observeAuth } from '../firebase/auth.js';
import { addMovie, removeMovie, hasMovie } from '../firebase/firestore.js';

renderNavbar();
renderFooter();

const message = document.getElementById('message');
const btnWatchlist = document.getElementById('btn-watchlist');
const btnWatched = document.getElementById('btn-watched');

const movieId = new URLSearchParams(window.location.search).get('id');
let movie = null;        // dữ liệu phim từ TMDb
let currentUser = null;  // người dùng đang đăng nhập (null nếu chưa)
let inWatchlist = false;
let inWatched = false;

// Cập nhật chữ và màu của 2 nút theo trạng thái
function updateButtons() {
  btnWatchlist.textContent = inWatchlist ? '✓ Đã trong Watchlist (bấm để xoá)' : '+ Thêm vào Watchlist';
  btnWatchlist.className = inWatchlist ? 'btn btn-danger' : 'btn btn-outline-light';
  btnWatched.textContent = inWatched ? '✓ Đã xem (bấm để bỏ)' : 'Đánh dấu đã xem';
  btnWatched.className = inWatched ? 'btn btn-success' : 'btn btn-outline-light';
}

// Bấm nút: đảo trạng thái trong Firestore
async function toggle(listName) {
  if (!currentUser) {
    alert('Bạn cần đăng nhập để dùng chức năng này.');
    window.location.href = 'login.html';
    return;
  }
  const isIn = listName === 'watchlist' ? inWatchlist : inWatched;
  try {
    if (isIn) {
      await removeMovie(listName, currentUser.uid, movie.id);
    } else {
      await addMovie(listName, currentUser.uid, movie);
    }
    if (listName === 'watchlist') inWatchlist = !isIn;
    else inWatched = !isIn;
    updateButtons();
  } catch (error) {
    console.error(error);
    message.innerHTML = '<div class="alert alert-danger">Không lưu được, vui lòng thử lại.</div>';
  }
}

function showTrailer(videos) {
  const trailer = videos.results.find(
    (v) => v.site === 'YouTube' && v.type === 'Trailer');
  const section = document.getElementById('trailer-section');
  if (!trailer) {
    section.innerHTML = '<p class="text-secondary">Chưa có trailer cho phim này.</p>';
    return;
  }
  section.innerHTML = `
    <h5>Trailer</h5>
    <div class="ratio ratio-16x9">
      <iframe src="https://www.youtube.com/embed/${trailer.key}" allowfullscreen></iframe>
    </div>`;
}

function showMovie(details, credits, videos) {
  document.getElementById('poster').src = details.poster_path
    ? IMAGE_URL + details.poster_path : 'assets/images/no-poster.png';
  document.getElementById('title').textContent = details.title;
  document.getElementById('meta').textContent =
    `${(details.release_date || 'N/A').slice(0, 4)} · ${details.runtime || '?'} phút · ⭐ ${details.vote_average.toFixed(1)}`;
  document.getElementById('overview').textContent =
    details.overview || 'Chưa có mô tả bằng tiếng Việt.';

  const genreBox = document.getElementById('genres');
  details.genres.forEach((g) => {
    const badge = document.createElement('span');
    badge.className = 'badge bg-secondary me-1';
    badge.textContent = g.name;
    genreBox.appendChild(badge);
  });

  document.getElementById('cast').textContent =
    credits.cast.slice(0, 6).map((c) => c.name).join(', ') || 'Chưa có thông tin.';

  showTrailer(videos);
  document.getElementById('detail').classList.remove('d-none');
}

async function init() {
  if (!movieId) {
    message.innerHTML = '<div class="alert alert-warning">Không tìm thấy phim.</div>';
    return;
  }
  try {
    const [details, credits, videos] = await Promise.all([
      fetchMovieDetails(movieId), fetchCredits(movieId), fetchVideos(movieId)
    ]);
    movie = details;
    showMovie(details, credits, videos);
    updateButtons();

    // Khi biết trạng thái đăng nhập thì kiểm tra phim đã có trong danh sách chưa
    observeAuth(async (user) => {
      currentUser = user;
      if (user) {
        inWatchlist = await hasMovie('watchlist', user.uid, movie.id);
        inWatched = await hasMovie('watched', user.uid, movie.id);
      } else {
        inWatchlist = false;
        inWatched = false;
      }
      updateButtons();
    });
  } catch (error) {
    console.error(error);
    message.innerHTML = '<div class="alert alert-danger">Không tải được thông tin phim.</div>';
  }
}

btnWatchlist.addEventListener('click', () => toggle('watchlist'));
btnWatched.addEventListener('click', () => toggle('watched'));

init();