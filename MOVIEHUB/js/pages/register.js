import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { register, getAuthErrorMessage } from '../firebase/auth.js';

renderNavbar();
renderFooter();

const form = document.getElementById('register-form');
const message = document.getElementById('message');

function showMessage(text, type) {
  message.innerHTML = `<div class="alert alert-${type}">${text}</div>`;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;

  // Kiểm tra dữ liệu đầu vào
  if (name === '') return showMessage('Vui lòng nhập tên hiển thị.', 'warning');
  if (email === '') return showMessage('Vui lòng nhập email.', 'warning');
  if (password.length < 6) return showMessage('Mật khẩu phải có ít nhất 6 ký tự.', 'warning');

  try {
    await register(name, email, password);
    showMessage('Đăng ký thành công! Đang chuyển trang...', 'success');
    setTimeout(() => { window.location.href = 'index.html'; }, 1000);
  } catch (error) {
    showMessage(getAuthErrorMessage(error), 'danger');
  }
});