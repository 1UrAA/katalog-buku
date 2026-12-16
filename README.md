# Katalog Buku

Aplikasi Katalog Buku dengan Next.js App Router dan MySQL. Susunan halaman dasar Pertemuan 1 tetap digunakan. Halaman Buku memiliki CRUD buku, sedangkan halaman Kategori memiliki CRUD kategori, validasi Zod, dan form React Hook Form.

## Menjalankan

```bash
npm install
npm run dev
```

1. Jalankan MySQL dari XAMPP, Laragon, atau layanan MySQL/MariaDB yang tersedia.
2. Buka `database/schema.sql` di phpMyAdmin atau MySQL Workbench, lalu jalankan. Ini membuat database `db_buku`, tabel `books` dan `categories`, tanpa menghapus data lama.
3. Jalankan `database/seed.sql` hanya jika database belum berisi data contoh Pertemuan 1.
4. Salin `.env.example` menjadi `.env.local`, lalu sesuaikan `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, dan `DB_NAME` dengan konfigurasi MySQL Anda. XAMPP biasanya memakai `root` dengan password kosong secara lokal.
5. Jika server Next.js sudah berjalan saat `.env.local` dibuat/diubah, hentikan dengan `Ctrl+C`, lalu jalankan `npm run dev` lagi.

Buka `http://localhost:3000`. Halaman utama menyediakan tautan Buku dan Kategori. `/buku` menampilkan daftar, pencarian, tambah, ubah, dan hapus buku; `/kategori` mengelola kategori dan menampilkan jumlah buku; `/buku/[id]` menampilkan detail termasuk penerbit.

Jika database sudah tersedia, jangan jalankan ulang seed. Jalankan `database/migration-keterangan-kategori.sql` dan `database/migration-penerbit-buku.sql` masing-masing satu kali untuk menambah kolom baru, lalu pastikan koneksi pada `.env.local` cocok dengan MySQL Anda.

Pengambilan dan perubahan data memakai koneksi MySQL di `lib/db.js`. Server-side validation berjalan memakai Zod. Paket Prisma dari PDF belum dapat diunduh karena registry npm tidak dapat diakses pada sesi ini.

Jika Anda sudah membuat tabel menggunakan schema.sql versi sebelumnya dan tabel `books` belum memiliki kolom stok, jalankan `database/migration-stok.sql` satu kali. Jangan jalankan file seed berulang kali karena akan menggandakan buku contoh.

