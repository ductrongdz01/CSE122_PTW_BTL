import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { requireLogin } from '../firebase/auth.js';
import { getMovies } from '../firebase/firestore.js';
import { fetchGenres, discoverMovies, fetchTrending } from '../api/tmdb-api.js';
import { createMovieCard } from '../components/movie-card.js';

renderNavbar();
renderFooter();

const movieList = document.getElementById('movie-list');
const message = document.getElementById('message');
const reason = document.getElementById('reason');

// Đếm số lần mỗi thể loại xuất hiện trong các phim đã xem
function countGenres(movies) {
  const counts = {};
  movies.forEach((movie) => {
    (movie.genreIds || []).forEach((id) => {
      counts[id] = (counts[id] || 0) + 1;
    });
  });
  return counts;
}

requireLogin(async (user) => {
  try {
    const watched = await getMovies('watched', user.uid);
    const watchlist = await getMovies('watchlist', user.uid);

    // Tập các phim đã biết, để không gợi ý lại
    const known = new Set([...watched, ...watchlist].map((m) => String(m.id)));

    // Lấy 3 thể loại xem nhiều nhất
    const counts = countGenres(watched);
    const topIds = Object.keys(counts)
      .sort((a, b) => counts[b] - counts[a])
      .slice(0, 3);

    let results;
    if (topIds.length === 0) {
      reason.textContent = 'Bạn chưa xem phim nào, nên đây là các phim đang thịnh hành. ' +
        'Hãy đánh dấu vài phim đã xem để nhận gợi ý riêng.';
      results = (await fetchTrending()).results;
    } else {
      const genreData = await fetchGenres();
      const names = topIds.map((id) => {
        const found = genreData.genres.find((g) => String(g.id) === id);
        return found ? found.name : '';
      });
      reason.textContent = 'Dựa trên thể loại bạn hay xem: ' + names.join(', ');
      // Dấu | nghĩa là "một trong các thể loại"
      results = (await discoverMovies(topIds.join('|'))).results;
    }

    const suggestions = results.filter((m) => !known.has(String(m.id)));
    suggestions.forEach((movie) => movieList.appendChild(createMovieCard(movie)));

    if (suggestions.length === 0) {
      message.innerHTML = '<div class="alert alert-info">Chưa có gợi ý mới cho bạn.</div>';
    }
  } catch (error) {
    console.error(error);
    message.innerHTML = '<div class="alert alert-danger">Không tải được gợi ý.</div>';
  }
});