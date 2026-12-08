import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { daftarBuku, namaKategori } from "@/lib/contoh-data";
import Memuat from "@/components/Memuat";

export const metadata = { title: "Detail Buku · Katalog Buku" };

export default function HalamanDetailBuku({ params }) {
  return <div className="max-w-2xl"><Suspense fallback={<Memuat />}><DetailBuku params={params} /></Suspense></div>;
}

async function DetailBuku({ params }) {
  const { id } = await params;
  const buku = daftarBuku.find((item) => item.id === Number(id));
  if (!buku) notFound();

  return (
    <>
      <h1 className="text-2xl font-bold">{buku.judul}</h1>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-xl bg-white p-5 shadow-sm">
        <dt className="text-slate-500">Penulis</dt><dd>{buku.penulis}</dd>
        <dt className="text-slate-500">Tahun terbit</dt><dd>{buku.tahun}</dd>
        <dt className="text-slate-500">Kategori</dt><dd>{namaKategori(buku.kategori_id)}</dd>
        <dt className="text-slate-500">Stok</dt><dd>{buku.stok === 0 ? "Habis" : buku.stok}</dd>
      </dl>
      <Link href="/buku" className="mt-4 inline-block text-indigo-700 hover:underline">Kembali ke daftar buku</Link>
    </>
  );
}
