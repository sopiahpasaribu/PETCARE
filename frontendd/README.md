
# 🐾 PetCare

PetCare adalah aplikasi layanan perawatan hewan peliharaan yang memungkinkan pengguna untuk melakukan booking layanan secara mudah, termasuk fitur **Booking Sekarang, Bayar Nanti**. Aplikasi ini memiliki dua jenis pengguna: **User** dan **Admin**.

## ✨ Fitur

### 🐶 1. User

Pengguna dapat melakukan berbagai aktivitas terkait hewan peliharaan mereka:

* 🐾 **Tambah Hewan:** Menambahkan data hewan peliharaan yang akan menerima layanan.
* 🛁 **Tambah Layanan:** Memilih layanan yang ingin digunakan, seperti grooming, konsultasi kesehatan, vaksinasi, dan penitipan.
* 📅 **Booking Sekarang, Bayar Nanti:** Membuat janji temu dengan layanan pilihan, lalu membayar nanti sebelum layanan diberikan.
* ✏️ **Edit Profil:** Memperbarui informasi akun, termasuk nama, dan nomor telepon.

### 👩‍💼 2. Admin

Admin bertugas mengelola layanan dan memantau booking dari pengguna:

* 📋 **Booking:** Melihat daftar booking dari pengguna dan **mengonfirmasi status pemesanan**, misalnya `PENDING → CONFIRMED → PAID`.
* 🔍 **Search & Sort:** Mencari booking atau layanan berdasarkan nama status; serta menyortir daftar berdasarkan id pemesanan.

## 🚀 Cara Menggunakan

1. **User:**

   * 📝 Daftar dan login.
   * 🐕 Tambah hewan peliharaan.
   * 🛁 Pilih layanan yang diinginkan.
   * 📅 Buat booking melalui fitur “Booking Sekarang”.
   * 💵 Lakukan pembayaran nanti sebelum layanan diberikan.
   * ✏️ Perbarui profil sesuai kebutuhan.

2. **Admin:**

   * 🔑 Login sebagai admin.
   * ➕ Tambah atau kelola layanan PetCare.
   * 👀 Pantau booking pengguna, konfirmasi status pemesanan.
   * 🔍 Gunakan fitur **Search & Sort** untuk menemukan booking atau layanan dengan cepat.

## 🛠️ Teknologi

* **Frontend:** React, Tailwind CSS
* **Backend:** Spring Boot
* **Database:** PostgreSQL
* **Otentikasi:** JWT / Token Based Authentication

## 📌 Alur Booking Sekarang, Bayar Nanti

1. 🐾 Pengguna memilih layanan dan jadwal.
2. 📅 Klik **Booking Sekarang** → booking disimpan dengan status `PENDING`.
3. 👩‍💼 Admin dapat melihat booking dan mengonfirmasi status.
4. 💵 Pengguna membayar ditempat sebelum layanan diberikan.

## 🤝 Kontribusi

Kontribusi terbuka! Silakan buat pull request atau laporkan issue jika ada fitur baru yang ingin ditambahkan.
