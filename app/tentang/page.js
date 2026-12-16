export const metadata = { title: "Tentang · Katalog Buku" };

// Menjelaskan tujuan aplikasi dan fitur yang tersedia bagi pengguna.
export default function HalamanTentang() {
  return (
    <article className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Tentang Aplikasi</h1>
      <p>Katalog Buku adalah aplikasi latihan untuk mengelola buku dan kategori dengan data yang dibaca dan disimpan di database MySQL.</p>
      <h2 className="text-lg font-semibold">Yang bisa dilakukan</h2>
      <ul className="list-inside list-disc space-y-1 text-slate-700">
        <li>Melihat daftar kategori dan jumlah buku.</li>
        <li>Mencari, menambahkan, mengubah, dan menghapus buku.</li>
        <li>Mengelola kategori dengan keterangan.</li>
        <li>Membuka detail buku, termasuk penerbit, tahun terbit, kategori, dan stok.</li>
      </ul>
    </article>
  );
}
