# Laporan Analisis: Virtual Machine vs Docker Container

Laporan ini merangkum perbedaan mendasar, kelebihan, dan kekurangan antara penggunaan Virtual Machine (VM) dan Docker (Containerization) berdasarkan struktur proyek yang telah dikonfigurasi.

## 1. Tabel Perbandingan Utama

| Fitur | Virtual Machine (VM) | Docker (Container) |
| :--- | :--- | :--- |
| **Arsitektur** | Memiliki Guest OS sendiri di atas Hypervisor. | Berbagi kernel Host OS, berjalan di atas Docker Engine. |
| **Ukuran (Size)** | Besar (GigaBytes) karena berisi full OS. | Kecil (MegaBytes) karena hanya berisi aplikasi & library. |
| **Kecepatan Boot** | Lambat (Menit). Perlu booting OS dulu. | Sangat Cepat (Detik). Langsung menjalankan proses aplikasi. |
| **Penggunaan Resource** | Tinggi (Dedicated RAM/CPU). | Efisien (Menggunakan resource sesuai kebutuhan). |
| **Isolasi** | Isolasi penuh (Hardware level). Lebih aman. | Isolasi level proses. Cukup aman, namun kernel dibagi. |
| **Portabilitas** | Kurang fleksibel (export/import file VM besar). | Sangat fleksibel (cukup copy `Dockerfile` atau pull image). |

---

## 2. Analisis Berdasarkan Proyek

### A. Pendekatan Virtualisasi (Folder `Virtualization`)
Pada bagian ini, kita melihat adanya file screenshot seperti `vm install.jpeg` dan `network-config.jpeg`. Hal ini menunjukkan bahwa:
* **Proses Berat:** Kita harus melakukan instalasi Sistem Operasi (ISO) secara manual dari awal.
* **Konfigurasi Manual:** Pengaturan jaringan dan *shared folder* harus dikonfigurasi satu per satu di menu pengaturan Hypervisor (seperti VirtualBox/VMware).
* **Beban Sistem:** Satu VM akan memakan porsi RAM yang tetap (misal: 2GB atau 4GB) meskipun aplikasi di dalamnya sedang diam (idle).

### B. Pendekatan Containerization (Folder `Containerization`)
Pada bagian ini, kita hanya melihat `app.js`, `Dockerfile`, dan `docker-compose.yml`. Hal ini menunjukkan bahwa:
* **Efisien:** Tidak perlu menginstal OS. Cukup definisikan `FROM node` di `Dockerfile`, dan lingkungan (environment) sudah siap.
* **Reproducible (Dapat Diulang):** Siapapun yang memiliki file `docker-compose.yml` dapat menjalankan aplikasi yang sama persis dengan satu perintah, tanpa perlu setting jaringan manual yang rumit.
* **Ringan:** Container hanya mengambil resource (RAM/CPU) yang dibutuhkan oleh `app.js` saat itu saja.

---

## 3. Kesimpulan

### Kapan Menggunakan VM?
* Jika membutuhkan isolasi keamanan tingkat tinggi.
* Jika ingin menjalankan OS yang sama sekali berbeda dengan Host (misal: Menjalankan Windows di atas Linux).
* Untuk aplikasi legacy (jadul) yang membutuhkan konfigurasi OS spesifik.

### Kapan Menggunakan Docker?
* Untuk pengembangan aplikasi modern (Microservices, Web Apps seperti `app.js`).
* Jika membutuhkan deployment yang cepat dan sering (CI/CD).
* Untuk menghemat biaya server dan resource komputer.

>