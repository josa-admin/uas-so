# Dokumentasi Proyek Containerization

File ini mendokumentasikan struktur proyek dan cara menjalankan aplikasi yang telah dikontainerisasi menggunakan Docker.

## 📂 Struktur Proyek

Berikut adalah hierarki file dalam folder `Containerization`:

```text
Containerization/
├── app/
│   ├── app.js             # Logika utama aplikasi (Backend/Node.js)
│   └── index.html         # Antarmuka pengguna (Frontend)
├── docker-compose.yml     # Konfigurasi untuk menjalankan multi-container
├── Dockerfile             # Blueprint untuk mem-build image aplikasi
└── README-containerization.md