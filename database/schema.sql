-- Aman dijalankan lebih dari sekali; tidak menghapus data yang sudah ada.
-- Membuat database dan tabel katalog tanpa menghapus isi database yang sudah ada.
CREATE DATABASE IF NOT EXISTS db_buku
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE db_buku;

CREATE TABLE IF NOT EXISTS categories (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  nama VARCHAR(100) NOT NULL,
  keterangan VARCHAR(200) NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_categories_nama (nama)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS books (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  judul VARCHAR(255) NOT NULL,
  penulis VARCHAR(255) NOT NULL,
  penerbit VARCHAR(100) NOT NULL DEFAULT '-',
  tahun SMALLINT UNSIGNED NOT NULL,
  stok INT UNSIGNED NOT NULL DEFAULT 0,
  kategori_id INT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_books_judul (judul),
  KEY idx_books_penulis (penulis),
  KEY idx_books_kategori (kategori_id),
  CONSTRAINT fk_books_category FOREIGN KEY (kategori_id)
    REFERENCES categories (id) ON UPDATE CASCADE ON DELETE SET NULL,
  CONSTRAINT ck_books_tahun CHECK (tahun BETWEEN 1000 AND 2200)
) ENGINE=InnoDB;

INSERT INTO categories (id, nama) VALUES
  (1, 'Novel'),
  (2, 'Pengembangan Diri'),
  (3, 'Pemrograman'),
  (4, 'Sains'),
  (5, 'Sejarah'),
  (6, 'Komik')
ON DUPLICATE KEY UPDATE nama = VALUES(nama);
