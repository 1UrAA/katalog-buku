-- Mengisi data awal contoh Pertemuan 1; jalankan satu kali agar buku tidak terduplikasi.
USE db_buku;

INSERT INTO books (judul, penulis, penerbit, tahun, stok, kategori_id) VALUES
  ('Laskar Pelangi', 'Andrea Hirata', '-', 2005, 7, 1),
  ('Bumi Manusia', 'Pramoedya Ananta Toer', '-', 1980, 4, 1),
  ('Ronggeng Dukuh Paruk', 'Ahmad Tohari', '-', 1982, 0, 1),
  ('Cantik Itu Luka', 'Eka Kurniawan', '-', 2002, 3, 1),
  ('Filosofi Teras', 'Henry Manampiring', '-', 2018, 9, 2),
  ('Atomic Habits', 'James Clear', '-', 2018, 5, 2),
  ('Clean Code', 'Robert C. Martin', '-', 2008, 2, 3),
  ('The Pragmatic Programmer', 'Andrew Hunt dan David Thomas', '-', 1999, 1, 3),
  ('Eloquent JavaScript', 'Marijn Haverbeke', '-', 2011, 6, 3),
  ('Cosmos', 'Carl Sagan', '-', 1980, 2, 4),
  ('A Brief History of Time', 'Stephen Hawking', '-', 1988, 0, 4),
  ('Sapiens', 'Yuval Noah Harari', '-', 2011, 8, 5);
