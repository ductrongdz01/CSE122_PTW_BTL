import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { login, getAuthErrorMessage } from '../firebase/auth.js';

renderNavbar();
renderFooter();

const form = document.getElementById('login-form');
const message = document.getElementById('message');

function showMessage(text, type) {
  message.innerHTML = `<div class="alert alert-${type}">${text}</div>`;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  const password = form.password.value;

  if (email === '' || password === '') {
    return showMessage('Vui lòng nhập đầy đủ email và mật khẩu.', 'warning');
  }

  try {
    await login(email, password);
    window.location.href = 'index.html';
  } catch (error) {
    showMessage(getAuthErrorMessage(error), 'danger');
  }
});