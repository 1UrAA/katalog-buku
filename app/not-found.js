import Link from "next/link";

export default function TidakDitemukan() {
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">Data tidak ditemukan</h1>
      <p className="text-slate-600">Halaman atau buku yang Anda cari tidak tersedia.</p>
      <Link href="/buku" className="text-indigo-700 underline">Kembali ke daftar buku</Link>
    </div>
  );
}
