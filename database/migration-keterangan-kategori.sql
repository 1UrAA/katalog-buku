-- Menambah kolom keterangan pada database lama; jalankan satu kali setelah tabel categories ada.
USE db_buku;
ALTER TABLE categories ADD COLUMN keterangan VARCHAR(200) NULL AFTER nama;
