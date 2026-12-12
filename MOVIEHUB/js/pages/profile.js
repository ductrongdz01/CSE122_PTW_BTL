import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { requireLogin, updateDisplayName } from '../firebase/auth.js';
import { getMovies, getRatings } from '../firebase/firestore.js';
import { fetchGenres } from '../api/tmdb-api.js';

renderNavbar();
renderFooter();

const message = document.getElementById('message');
const nameForm = document.getElementById('name-form');
const nameInput = document.getElementById('name-input');
let currentUser = null;

function showMessage(text, type) {
  message.innerHTML = `<div class="alert alert-${type}">${text}</div>`;
}

// Vẽ thanh thống kê thể loại (tối đa 5 thể loại)
function showGenreStats(watched, genreList) {
  const counts = {};
  watched.forEach((m) => {
    (m.genreIds || []).forEach((id) => { counts[id] = (counts[id] || 0) + 1; });
  });
  const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 5);
  const box = document.getElementById('genre-stats');

  if (top.length === 0) {
    box.textContent = 'Chưa có dữ liệu. Hãy đánh dấu vài phim là đã xem.';
    return;
  }
  const max = counts[top[0]];
  top.forEach((id) => {
    const genre = genreList.find((g) => String(g.id) === id);
    const percent = Math.round((counts[id] / max) * 100);
    const row = document.createElement('div');
    row.className = 'mb-2';
    row.innerHTML = `
      <div class="d-flex justify-content-between small">
        <span class="genre-name"></span><span>${counts[id]} phim</span>
      </div>
      <div class="progress" style="height: 8px;">
        <div class="progress-bar bg-danger" style="width: ${percent}%"></div>
      </div>`;
    row.querySelector('.genre-name').textContent = genre ? genre.name : 'Khác';
    box.appendChild(row);
  });
}

requireLogin(async (user) => {
  currentUser = user;
  document.getElementById('user-email').textContent = user.email;
  nameInput.value = user.displayName || '';

  try {
    const watched = await getMovies('watched', user.uid);
    const watchlist = await getMovies('watchlist', user.uid);
    const ratings = await getRatings(user.uid);

    document.getElementById('stat-watched').textContent = watched.length;
    document.getElementById('stat-watchlist').textContent = watchlist.length;

    // Điểm trung bình các phim đã chấm
    const scores = Object.values(ratings).map((r) => r.rating);
    if (scores.length > 0) {
      const avg = scores.reduce((sum, s) => sum + s, 0) / scores.length;
      document.getElementById('stat-avg').textContent = avg.toFixed(1);
    }

    const genreData = await fetchGenres();
    showGenreStats(watched, genreData.genres);
  } catch (error) {
    console.error(error);
    showMessage('Không tải được thống kê.', 'danger');
  }
});

nameForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  if (name === '') return showMessage('Tên hiển thị không được để trống.', 'warning');

  try {
    await updateDisplayName(currentUser, name);
    showMessage('Đã cập nhật tên hiển thị.', 'success');
  } catch (error) {
    console.error(error);
    showMessage('Không cập nhật được, vui lòng thử lại.', 'danger');
  }
});