import { auth, db } from './firebase-config.js';
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged, updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, setDoc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export async function register(name, email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  await updateProfile(cred.user, { displayName: name });
  // Lưu hồ sơ vào Firestore: users/{uid}
  await setDoc(doc(db, 'users', cred.user.uid), {
    displayName: name,
    email: email,
    createdAt: serverTimestamp()
  });
  return cred.user;
}

export async function login(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

export function logout() {
  return signOut(auth);
}

export function observeAuth(callback) {
  return onAuthStateChanged(auth, callback);
}

// Đổi mã lỗi Firebase sang tiếng Việt
export function getAuthErrorMessage(error) {
  const messages = {
    'auth/email-already-in-use': 'Email này đã được đăng ký.',
    'auth/invalid-email': 'Email không hợp lệ.',
    'auth/weak-password': 'Mật khẩu phải có ít nhất 6 ký tự.',
    'auth/invalid-credential': 'Email hoặc mật khẩu không đúng.',
    'auth/too-many-requests': 'Thử quá nhiều lần, vui lòng đợi một lát.',
    'auth/network-request-failed': 'Lỗi mạng, hãy kiểm tra kết nối.'
  };
  return messages[error.code] || 'Có lỗi xảy ra: ' + error.message;
}

// Dùng cho các trang cần đăng nhập: chưa đăng nhập thì chuyển về login
export function requireLogin(callback) {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = 'login.html';
      return;
    }
    callback(user);
  });
}

export async function updateDisplayName(user, name) {
  await updateProfile(user, { displayName: name });
  await setDoc(doc(db, 'users', user.uid), { displayName: name }, { merge: true });
}