-- Menambah kolom penerbit; buku lama otomatis mendapat nilai bawaan "-".
USE db_buku;
ALTER TABLE books ADD COLUMN penerbit VARCHAR(100) NOT NULL DEFAULT '-' AFTER penulis;
