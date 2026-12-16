# Kegiatan Terminal Praktikum 1–3

Dokumen ini merangkum perintah terminal yang tertulis di ketiga PDF, lalu membedakannya dari perintah yang sesuai dengan proyek Katalog Buku saat ini.

## Praktikum 1 — Membuat dan menjalankan proyek

### Memeriksa versi alat

```powershell
node -v
npm -v
git --version
```

PDF meminta Node.js minimal versi 20.9.

### Membuat proyek Next.js

```powershell
npx create-next-app@16.5.0 katalog-buku --js --tailwind --eslint --app --no-src-dir --import-alias "@/*" --use-npm --yes
cd katalog-buku
npm run dev
```

`npm run dev` menjalankan server pengembangan. Buka `http://localhost:3000`. Tekan `Ctrl+C` di terminal untuk menghentikannya.

### Menyimpan hasil ke Git

```powershell
git add .
git commit -m "Pertemuan 1: katalog dari data contoh"
```

## Praktikum 2 — CRUD kategori dan database

PDF meminta MySQL aktif. Database dapat diperiksa lewat phpMyAdmin atau melalui terminal:

```powershell
mysql -u root -p
```

Perintah berikut memasang paket Prisma, adapter MariaDB, Zod, dan React Hook Form yang dicontohkan PDF:

```powershell
npm install @prisma/client@7.10.1 @prisma/adapter-mariadb@7.10.1 zod@4.1.5 react-hook-form@7.62.0 @hookform/resolvers@5.2.2
npm install -D prisma@7.10.1 dotenv@17
```

Perintah Prisma di PDF:

```powershell
npx prisma migrate dev --name init
npx prisma generate
npx prisma db execute --file prisma/seed.sql
npx prisma studio
```

- `migrate dev` membuat/memperbarui struktur database dari schema Prisma.
- `generate` membuat Prisma Client.
- `db execute` menjalankan SQL seed.
- `studio` membuka antarmuka untuk melihat dan mengelola data database.

Migrasi tambahan pada tugas keterangan kategori:

```powershell
npx prisma migrate dev --name keterangan-kategori
npx prisma generate
```

### Menyimpan hasil ke Git

```powershell
git add .
git commit -m "Pertemuan 2: CRUD kategori dengan Prisma, Zod, React Hook Form"
git status --short
```

## Praktikum 3 — CRUD buku dan relasi kategori

PDF meminta memasang dependensi proyek, mengaktifkan MySQL, menyiapkan `.env`, lalu mengembalikan data awal:

```powershell
npm install
npx prisma db execute --file prisma/seed.sql
npm run dev
```

Untuk tugas kolom penerbit, PDF mencantumkan migrasi berikut:

```powershell
npx prisma migrate dev --name penerbit-buku
npx prisma generate
```

PDF meminta pemeriksaan dan menjalankan versi produksi dengan urutan:

```powershell
npm run lint
npm run build
npm start
```

`npm start` dipakai setelah `npm run build` berhasil.

### Menyimpan hasil ke Git

```powershell
git add .
git commit -m "Pertemuan 3: CRUD buku dengan relasi kategori"
```

## Perintah yang digunakan proyek sekarang

Proyek di folder ini saat ini masih memakai `mysql2` untuk MySQL, bukan Prisma. Perintah sehari-hari yang dapat digunakan:

```powershell
cd "C:\Users\Pongo 725\Documents\PelatihanBPVP\ProjectBPVP\belajar-pemrograman\katalog-buku"
npm install
npm run dev
```

Jika `.env.local` belum ada, buat salinannya dari file contoh dengan PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Lalu isi nilai koneksi MySQL di `.env.local` dan mulai ulang server Next.js.

Perintah pemeriksaan dan produksi yang tersedia di `package.json`:

```powershell
npm run lint
npm run build
npm start
```

`mysql2`, Zod, dan React Hook Form sudah tercantum sebagai dependensi proyek. Bila paket perlu dipasang ulang setelah folder dipindahkan, jalankan `npm install` dari folder `katalog-buku`.

## Langkah database yang tidak dijalankan di terminal

Impor file SQL berikut lewat phpMyAdmin atau MySQL Workbench:

- `database/schema.sql` untuk membuat database dan tabel.
- `database/seed.sql` hanya untuk mengisi buku contoh pada database baru.
- `database/migration-stok.sql`, `database/migration-keterangan-kategori.sql`, dan `database/migration-penerbit-buku.sql` hanya jika kolom terkait belum ada.

Jangan jalankan seed berulang kali. Seed pada PDF Prisma menghapus data buku dan kategori sebelum mengisinya kembali, jadi jangan jalankan pada database berisi data yang ingin dipertahankan.

## Catatan penting tentang Prisma

Perintah Prisma di bagian Praktikum 2–3 adalah perintah yang **diminta oleh PDF**, tetapi belum menjadi perintah aktif untuk proyek saat ini. Pemasangan Prisma sebelumnya gagal karena registry npm tidak dapat ditemukan (`ENOTFOUND`). Koneksi proyek sekarang dijalankan melalui `lib/db.js` dan pengaturan `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, dan `DB_NAME` di `.env.local`. Jangan jalankan perintah migrasi atau seed Prisma sampai proyek benar-benar dikonversi ke Prisma.
