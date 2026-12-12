import { observeAuth, logout } from '../firebase/auth.js';

export function renderNavbar() {
  document.getElementById('navbar').innerHTML = `
    <nav class="navbar navbar-expand-lg navbar-dark navbar-custom">
      <div class="container">
        <a class="navbar-brand fw-bold" href="index.html">MovieHub</a>
        <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#menu">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="menu">
          <ul class="navbar-nav me-auto">
            <li class="nav-item"><a class="nav-link" href="index.html">Trang chủ</a></li>
            <li class="nav-item"><a class="nav-link" href="movies.html">Khám phá</a></li>
            <li class="nav-item"><a class="nav-link" href="watchlist.html">Watchlist</a></li>
            <li class="nav-item"><a class="nav-link" href="watched.html">Đã xem</a></li>
            <li class="nav-item"><a class="nav-link" href="recommendations.html">Gợi ý</a></li>
          </ul>
          <div id="auth-area" class="d-flex align-items-center gap-2"></div>
        </div>
      </div>
    </nav>`;

  observeAuth(updateAuthArea);
}

function updateAuthArea(user) {
  const area = document.getElementById('auth-area');
  if (user) {
    area.innerHTML = `
      <a class="btn btn-outline-light" href="profile.html"></a>
      <button class="btn btn-danger" id="btn-logout">Đăng xuất</button>`;
    // textContent để tránh chèn HTML từ tên người dùng
    area.querySelector('a').textContent = user.displayName || user.email;
    document.getElementById('btn-logout').addEventListener('click', async () => {
      await logout();
      window.location.href = 'index.html';
    });
  } else {
    area.innerHTML = `
      <a class="btn btn-outline-light" href="login.html">Đăng nhập</a>
      <a class="btn btn-danger" href="register.html">Đăng ký</a>`;
  }
}