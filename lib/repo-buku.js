import "server-only";
import { pool } from "@/lib/db";

const SELECT_BUKU = `
  SELECT b.id, b.judul, b.penulis, b.penerbit, b.tahun, b.stok, b.kategori_id,
         c.nama AS kategori, b.created_at
  FROM books b
  LEFT JOIN categories c ON c.id = b.kategori_id
`;

// Bagian query bersama yang mengambil data buku sekaligus nama kategorinya.
// JOIN menghubungkan buku dengan kategori, sementara LEFT JOIN tetap menampilkan buku tanpa kategori.

/** Mengambil seluruh buku dari MySQL untuk ditampilkan pada daftar dan laporan. */
export async function ambilSemuaBuku() {
  const [baris] = await pool.execute(`${SELECT_BUKU} ORDER BY b.id ASC`);
  return baris;
}

/** Mengambil satu buku untuk halaman detail atau form edit; null jika id tidak ada. */
export async function ambilBukuById(id) {
  const [baris] = await pool.execute(`${SELECT_BUKU} WHERE b.id = ? LIMIT 1`, [id]);
  return baris[0] ?? null;
}

/** Menambahkan buku baru menggunakan query berparameter, lalu mengambil kembali datanya. */
export async function tambahBuku({ judul, penulis, penerbit, tahun, stok, kategori_id }) {
  const [hasil] = await pool.execute(
    "INSERT INTO books (judul, penulis, penerbit, tahun, stok, kategori_id) VALUES (?, ?, ?, ?, ?, ?)",
    [judul, penulis, penerbit, tahun, stok, kategori_id],
  );
  return ambilBukuById(hasil.insertId);
}

/** Memperbarui isi buku berdasarkan id dan mengembalikan data terbaru. */
export async function ubahBuku(id, { judul, penulis, penerbit, tahun, stok, kategori_id }) {
  await pool.execute(
    "UPDATE books SET judul = ?, penulis = ?, penerbit = ?, tahun = ?, stok = ?, kategori_id = ? WHERE id = ?",
    [judul, penulis, penerbit, tahun, stok, kategori_id, id],
  );
  return ambilBukuById(id);
}

/** Menghapus buku berdasarkan id; hasilnya menandakan apakah ada baris yang terhapus. */
export async function hapusBuku(id) {
  const [hasil] = await pool.execute("DELETE FROM books WHERE id = ?", [id]);
  return hasil.affectedRows > 0;
}

/** Mengambil daftar kategori beserta hitungan buku untuk halaman kategori. */
export async function ambilKategoriDenganJumlah() {
  const [baris] = await pool.execute(`
    SELECT c.id, c.nama, c.keterangan, COUNT(b.id) AS jumlah_buku
    FROM categories c
    LEFT JOIN books b ON b.kategori_id = c.id
    GROUP BY c.id, c.nama
    ORDER BY c.id
  `);
  return baris;
}

/** Mengambil kategori yang dipakai sebagai pilihan pada form buku. */
export async function ambilKategori() {
  const [baris] = await pool.execute("SELECT id, nama, keterangan FROM categories ORDER BY nama");
  return baris;
}

/** Mengambil satu kategori untuk mengisi form ubah kategori. */
export async function ambilKategoriById(id) {
  const [baris] = await pool.execute("SELECT id, nama, keterangan FROM categories WHERE id = ? LIMIT 1", [id]);
  return baris[0] ?? null;
}

/** Menambahkan kategori baru ke database. */
export async function tambahKategori({ nama, keterangan }) {
  const [hasil] = await pool.execute(
    "INSERT INTO categories (nama, keterangan) VALUES (?, ?)",
    [nama, keterangan],
  );
  return hasil.insertId;
}

/** Mengubah nama atau keterangan kategori yang dipilih. */
export async function ubahKategori(id, { nama, keterangan }) {
  await pool.execute("UPDATE categories SET nama = ?, keterangan = ? WHERE id = ?", [nama, keterangan, id]);
  return ambilKategoriById(id);
}

/** Menghapus kategori; database menolak jika kategori masih dipakai oleh buku. */
export async function hapusKategori(id) {
  const [hasil] = await pool.execute("DELETE FROM categories WHERE id = ?", [id]);
  return hasil.affectedRows > 0;
}
