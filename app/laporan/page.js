import { Suspense } from "react";
import { ambilKategori, ambilSemuaBuku } from "@/lib/repo-buku";
import LaporanStok from "@/components/LaporanStok";
import Memuat from "@/components/Memuat";

export const metadata = { title: "Laporan Stok · Katalog Buku" };

// Menampilkan judul laporan; isi laporan dimuat terpisah di dalam Suspense.
export default function HalamanLaporan() {
  return (
    <div>
      <h1 className="mb-2 text-2xl font-bold">Laporan Stok Buku</h1>
      <p className="mb-5 text-slate-600">Lihat sisa stok dan kategori, lalu gunakan pilihan filter untuk mempersempit laporan.</p>
      <Suspense fallback={<Memuat />}><DataLaporan /></Suspense>
    </div>
  );
}

// Mengambil data buku dan kategori dari MySQL untuk diberikan ke komponen laporan.
async function DataLaporan() {
  const [daftarBuku, daftarKategori] = await Promise.all([ambilSemuaBuku(), ambilKategori()]);
  return <LaporanStok daftarBuku={daftarBuku} daftarKategori={daftarKategori} />;
}
