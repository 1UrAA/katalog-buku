export const metadata = { title: "Tentang · Katalog Buku" };

export default function HalamanTentang() {
  return (
    <article className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-bold">Tentang Aplikasi</h1>
      <p>Katalog Buku adalah aplikasi latihan untuk melihat koleksi buku, mencari judul atau penulis, dan mengenali kategori serta jumlah stok. Data saat ini disimpan sebagai contoh di dalam aplikasi.</p>
      <h2 className="text-lg font-semibold">Yang bisa dilakukan</h2>
      <ul className="list-inside list-disc space-y-1 text-slate-700">
        <li>Melihat daftar kategori dan jumlah buku.</li>
        <li>Mencari buku berdasarkan judul atau nama penulis.</li>
        <li>Membuka detail buku, termasuk tahun terbit dan stok.</li>
      </ul>
    </article>
  );
}
