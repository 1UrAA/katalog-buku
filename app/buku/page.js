import { daftarBuku, namaKategori } from "@/lib/contoh-data";
import TabelBuku from "@/components/TabelBuku";

export const metadata = { title: "Buku · Katalog Buku" };

export default function HalamanBuku() {
  const buku = daftarBuku.map((item) => ({ ...item, kategori: namaKategori(item.kategori_id) }));
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Daftar Buku</h1>
      <TabelBuku daftarBuku={buku} />
    </div>
  );
}
