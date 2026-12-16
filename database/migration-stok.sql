-- Menambah kolom stok pada database versi lama; jalankan hanya jika kolom stok belum ada.
USE db_buku;
ALTER TABLE books ADD COLUMN stok INT UNSIGNED NOT NULL DEFAULT 0;

UPDATE books SET stok = CASE id
  WHEN 1 THEN 7 WHEN 2 THEN 4 WHEN 3 THEN 0 WHEN 4 THEN 3
  WHEN 5 THEN 9 WHEN 6 THEN 5 WHEN 7 THEN 2 WHEN 8 THEN 1
  WHEN 9 THEN 6 WHEN 10 THEN 2 WHEN 11 THEN 0 WHEN 12 THEN 8
  ELSE stok
END;
