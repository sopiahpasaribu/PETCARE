// services/api.js
import axios from 'axios';

// 🔗 Base URL API
const API_URL = 'http://localhost:8080/api';

// 🔧 Setup instance axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ====================
// === INTERCEPTOR REQUEST (Tambahkan Token Otomatis) ===
// ====================
api.interceptors.request.use(
  (config) => {
    config = config || {};
    config.headers = config.headers || {};

    const token = localStorage.getItem('token'); // Ambil token dari localStorage
    console.log('Token dari localStorage:', token);
    if (token) {
      // Jika token ada → pasang ke Authorization header
      config.headers.Authorization = `Bearer ${token}`;
      console.log('Authorization header terpasang:', config.headers.Authorization);
    } else {
      console.warn('Token tidak ditemukan di localStorage');
    }
    return config;
  },
  (err) => Promise.reject(err)
);

// ====================
// === INTERCEPTOR RESPONSE (Error Handler Global) ===
// ====================
api.interceptors.response.use(
  (response) => {
    console.log('Response diterima:', response);
    return response;
  },
  (error) => {
    console.error('API Error:', error);

    if (error && error.response) {
      console.error('Detail error response:', error.response);

      const status = error.response.status;
      if (status === 401) {
        // Jika unauthorized → hapus token & arahkan ke login
        console.log('Unauthorized, redirect ke login');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      } else if (status === 403) {
        // Jika forbidden → akses ditolak
        console.warn('Akses ditolak - periksa izin user');
      }
    }
    return Promise.reject(error);
  }
);

// ====================
// 🐾 PET ENDPOINTS
// ====================
// Ambil semua pets milik user login
export const getMyPets = () => api.get('/user/pets').then(res => res.data);
// Tambah pet baru
export const addPet = (petData) => api.post('/user/pets', petData).then(res => res.data);
// Update data pet
export const updatePet = (id, petData) => api.put(`/pets/${id}`, petData).then(res => res.data);
// Hapus pet
export const deletePet = (id) => api.delete(`/pets/${id}`).then(res => res.data);
// Detail pet
export const getPetDetail = (id) => api.get(`/pets/${id}`).then(res => res.data);

// ====================
// 📅 BOOKING ENDPOINTS
// ====================
// Ambil semua booking (khusus admin)
export const getAllBookings = () => api.get('/bookings').then(res => res.data);
// Ambil booking by ID
export const getBookingById = (id) => api.get(`/bookings/${id}`).then(res => res.data);
// Cari booking berdasarkan nama user / pet / service
export const searchBookings = (keyword) =>
  api.get(`/bookings/search?keyword=${keyword}`).then(res => res.data);
// Urutkan booking berdasarkan tanggal (asc/desc)
export const sortBookings = (order = "asc") =>
  api.get(`/bookings/sort?order=${order}`).then(res => res.data);

// Buat booking baru (oleh user login)
export const createBooking = (bookingData) => {
  console.log('createBooking raw:', bookingData);

  if (!bookingData || (!bookingData.petId && bookingData.petId !== 0) || (!bookingData.serviceId && bookingData.serviceId !== 0)) {
    console.warn('createBooking: petId atau serviceId kosong', bookingData);
  }

  const params = {
    petId: bookingData?.petId,
    serviceId: bookingData?.serviceId,
  };

  const body = {
    bookingDate: bookingData?.bookingDate,
    bookingTime: bookingData?.bookingTime,
  };

  console.log('createBooking akan mengirim:', params, 'body:', body);

  return api.post('/user/bookings', body, { params }).then(res => res.data);
};

// Update status booking (khusus admin)
export const updateBookingStatus = (id, status) =>
  api.put(`/bookings/${id}/status?status=${status}`).then(res => res.data);
// Hapus booking
export const deleteBooking = (id) => api.delete(`/bookings/${id}`).then(res => res.data);
// Ambil semua booking milik user login
export const getUserBookings = () => api.get('/user/bookings').then(res => res.data);
// Alias biar kompatibel dengan kode lama
export const getMyBookings = getUserBookings;

// ====================
// 🛠 SERVICE ENDPOINTS
// ====================
// Ambil semua layanan (umum / user)
export const getAllServices = () =>
  api.get('/services').then(res => res.data);
// Ambil layanan milik admin login
export const getMyServices = () =>
  api.get('/admin/services').then(res => res.data);
// Tambah layanan baru (admin login)
export const createService = (serviceData) =>
  api.post('/admin/services', serviceData).then(res => res.data);
// Update layanan (admin login)
export const updateService = (id, serviceData) =>
  api.put(`/admin/services/${id}`, serviceData).then(res => res.data);
// Hapus layanan (admin login)
export const deleteService = (id) =>
  api.delete(`/admin/services/${id}`).then(res => res.data);

// 📑 Ambil booking dengan pagination (khusus admin)
export const getBookingsWithPagination = (page = 0, size = 10, sortBy = "id", direction = "asc") =>
  api.get(`/bookings/page?page=${page}&size=${size}&sortBy=${sortBy}&direction=${direction}`)
     .then(res => res.data);

// ====================
// 🐕 PET POINTS, OUTLETS, SERVICES BY TYPE
// ====================
// Ambil poin user
export const getMyPetPoints = () => api.get('/petpoints/my-points').then(res => res.data);
// Gunakan poin
export const usePetPoints = (points) => api.post(`/petpoints/use-points?points=${points}`).then(res => res.data);
// Ambil daftar outlet
export const getOutlets = (search) =>
  api.get('/bookings/outlets', { params: { search } }).then(res => res.data);
// Ambil daftar layanan berdasarkan tipe
export const getServices = (type) =>
  api.get('/bookings/services', { params: { type } }).then(res => res.data);

// ====================
// 👤 USER PROFILE
// ====================
// Update profil user
export const updateUserProfile = (userData) =>
  api.put('/user/profile', userData).then(res => res.data);
// Hapus akun user
export const deleteUserAccount = () =>
  api.delete('/user').then(res => res.data);

export default api;
