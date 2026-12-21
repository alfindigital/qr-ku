# QRku: Pembuat QR Code Gratis

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Pembuat QR code di browser untuk WiFi, WhatsApp, kontak (vCard), link menu restoran, dan teks atau link biasa. Untuk pemilik warung, kafe, dan siapa pun yang butuh QR cepat tanpa daftar akun.

**Coba langsung: https://qrku.alfindigital.com**

## Yang bisa dilakukan

- Jenis QR: link, WhatsApp (dengan pesan otomatis), teks, email, telepon, lokasi Google Maps, WiFi, dan kartu kontak vCard. Halaman khusus tersedia untuk QR menu restoran.
- Atur tampilan: warna, bentuk titik, logo di tengah, teks di bawah QR, tingkat koreksi kesalahan, dan ukuran cetak.
- Unduh sebagai PNG, SVG, atau PDF A4, salin gambar, atau bagikan tautan editor.
- Riwayat QR yang pernah disimpan, tersimpan di browser perangkatmu. Password WiFi tidak ikut disimpan ke riwayat, draft otomatis, maupun link bagikan (penerima perlu mengetik sendiri).
- Isian kamu diproses di browser dan tidak dikirim ke server aplikasi. Situs ini di-host lewat Lovable, yang menambahkan skrip statistik pengunjung miliknya sendiri.

## Jalankan di komputer sendiri

Repo ini memakai bun (`bun.lock`).

```bash
git clone https://github.com/alfindigital/qr-ku.git
cd qr-ku
bun install
bun run dev
```

Perintah lain: `bun run lint`, `bun run build`.

## Teknologi

TanStack Start, React, TypeScript, Tailwind CSS, shadcn/ui.

## Kontribusi

Lihat [CONTRIBUTING.md](CONTRIBUTING.md).

## Lisensi

[MIT](LICENSE)
