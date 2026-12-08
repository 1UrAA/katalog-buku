import Link from "next/link";

function KartuMenu({ judul, keterangan, href }) {
  return (
    <Link href={href} className="block rounded-xl bg-white p-6 shadow-sm transition hover:shadow-md hover:ring-2 hover:ring-indigo-300">
      <h2 className="text-xl font-semibold text-indigo-700">{judul}</h2>
      <p className="mt-2 text-slate-600">{keterangan}</p>
    </Link>
  );
}

export default function Beranda() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Katalog Buku</h1>
        <p className="mt-2 text-slate-600">Aplikasi sederhana untuk mencatat buku dan kategorinya.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <KartuMenu judul="Buku" keterangan="Lihat dan cari daftar buku." href="/buku" />
        <KartuMenu judul="Kategori" keterangan="Lihat jumlah buku di setiap kategori." href="/kategori" />
      </div>
    </div>
  );
}
