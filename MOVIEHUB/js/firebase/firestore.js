import { db } from './firebase-config.js';
import {
  doc, setDoc, deleteDoc, getDoc, getDocs, collection, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// listName là 'watchlist' hoặc 'watched'
// Đường dẫn: users/{uid}/{listName}/{movieId}
function movieRef(listName, uid, movieId) {
  return doc(db, 'users', uid, listName, String(movieId));
}

export async function addMovie(listName, uid, movie) {
  await setDoc(movieRef(listName, uid, movie.id), {
    title: movie.title,
    posterPath: movie.poster_path || '',
    releaseDate: movie.release_date || '',
    genreIds: movie.genres ? movie.genres.map((g) => g.id) : [],
    addedAt: serverTimestamp()
  });
}

export async function removeMovie(listName, uid, movieId) {
  await deleteDoc(movieRef(listName, uid, movieId));
}

export async function hasMovie(listName, uid, movieId) {
  const snap = await getDoc(movieRef(listName, uid, movieId));
  return snap.exists();
}

// Dùng ở các trang Watchlist, Đã xem
export async function getMovies(listName, uid) {
  const snap = await getDocs(collection(db, 'users', uid, listName));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function setRating(uid, movieId, rating, review) {
  await setDoc(doc(db, 'users', uid, 'ratings', String(movieId)), {
    rating: rating,
    review: review,
    updatedAt: serverTimestamp()
  });
}

// Trả về object dạng { movieId: { rating, review } }
export async function getRatings(uid) {
  const snap = await getDocs(collection(db, 'users', uid, 'ratings'));
  const result = {};
  snap.docs.forEach((d) => { result[d.id] = d.data(); });
  return result;
}