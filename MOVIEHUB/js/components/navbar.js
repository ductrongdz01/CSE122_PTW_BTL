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
          <a class="btn btn-danger" href="login.html">Đăng nhập</a>
        </div>
      </div>
    </nav>`;
}