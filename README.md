# QRku: Pembuat QR Code Gratis

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Pembuat QR code di browser untuk WiFi, WhatsApp, kontak (vCard), link menu restoran, dan teks atau link biasa. Untuk pemilik warung, kafe, dan siapa pun yang butuh QR cepat tanpa daftar akun.

**Coba langsung: https://qrku.alfindigital.com**

## Print Studio

[Buka Print Studio](https://qrku.alfindigital.com/#studio) · [English](https://qrku.alfindigital.com/#en)

Unggah CSV UTF-8 dengan dua kolom, `label` dan `data`. Sekali proses bisa membuat sampai 200 QR, 12 label per lembar A4. Tiap QR dibaca ulang di browser dan dicocokkan dengan data asalnya. Cetak satu lembar percobaan sebelum mencetak semuanya.

CSV maksimal 250 KB, nama label maksimal 32 karakter, isi QR maksimal 500 byte. Ganti data contoh sebelum mencetak. Simpan CSV WiFi dengan aman karena isinya mencakup kata sandi.

*English: upload a CSV with `label` and `data` columns to print up to 200 verified QR labels, 12 per A4 sheet.*

```csv
label,data
Table 01,https://example.com/menu/1
Table 02,https://example.com/menu/2
```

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
