import { daftarBuku, daftarKategori } from "@/lib/contoh-data";

export const metadata = { title: "Kategori · Katalog Buku" };

export default function HalamanKategori() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Kategori</h1>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr><th className="px-4 py-3">Nama</th><th className="px-4 py-3">Jumlah buku</th></tr>
          </thead>
          <tbody>
            {daftarKategori.map((kategori) => (
              <tr key={kategori.id} className="border-t border-slate-200">
                <td className="px-4 py-3">{kategori.nama}</td>
                <td className="px-4 py-3">{daftarBuku.filter((buku) => buku.kategori_id === kategori.id).length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
