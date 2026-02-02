# Dokumentasi Konfigurasi Virtualisasi

Dokumen ini menjelaskan langkah-langkah instalasi, konfigurasi jaringan, dan pengaturan shared folder pada Virtual Machine.

## Daftar Isi
1. [Instalasi VM](#1-instalasi-vm)
2. [Konfigurasi Jaringan](#2-konfigurasi-jaringan)
3. [Pengaturan Shared Folder](#3-pengaturan-shared-folder)

---

## 1. Instalasi VM
Bagian ini menunjukkan proses awal instalasi sistem operasi pada mesin virtual. Pastikan ISO sudah ter-mount dengan benar dan alokasi RAM serta CPU sudah sesuai.

![Proses Instalasi VM](./Screenshoot/vm-install.jpeg)

> **Catatan:** Pastikan mengikuti instruksi di layar hingga proses instalasi selesai.

---

## 2. Konfigurasi Jaringan
Berikut adalah pengaturan *Network Adapter* untuk memastikan Virtual Machine dapat terhubung ke internet atau berkomunikasi dengan mesin Host.

![Konfigurasi Network](./Screenshoot/network-config.jpeg)

* **Adapter Type:** (Sesuaikan, misal: NAT / Bridged Adapter)
* **Status:** Connected

---

## 3. Pengaturan Shared Folder
Bagian ini menjelaskan cara mengatur folder berbagi (*Shared Folder*) antara sistem operasi Host (komputer asli) dan Guest (Virtual Machine) untuk memudahkan transfer file.

![Shared Folder](./Screenshoot/shared-folder.jpeg)

**Langkah-langkah:**
1. Pilih folder di Host yang ingin dibagikan.
2. Centang opsi *Auto-mount* agar folder otomatis terbaca saat VM menyala.
3. Centang *Make Permanent* agar pengaturan tersimpan.

---