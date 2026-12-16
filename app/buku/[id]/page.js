import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Pesan from "@/components/Pesan";
import TombolHapus from "@/components/TombolHapus";
import Memuat from "@/components/Memuat";
import { ambilBukuById } from "@/lib/repo-buku";
import { hapusBukuAction } from "../actions";

export const metadata = { title: "Detail Buku · Katalog Buku" };

// Menyediakan batas loading untuk query buku detail.
export default function HalamanDetailBuku({ params, searchParams }) {
  return <div className="max-w-2xl"><Suspense fallback={<Memuat />}><IsiDetailBuku params={params} searchParams={searchParams} /></Suspense></div>;
}

// Mencari data buku berdasar id dan menampilkan rincian serta tombol pengelolaan.
async function IsiDetailBuku({ params, searchParams }) {
  const { id } = await params;
  const idAngka = Number(id);
  if (!Number.isInteger(idAngka) || idAngka < 1) notFound();
  const [buku, query] = await Promise.all([ambilBukuById(idAngka), searchParams]);
  if (!buku) notFound();
  return (
    <>
      <Pesan pesan={typeof query?.pesan === "string" ? query.pesan : ""} />
      <h1 className="text-2xl font-bold">{buku.judul}</h1>
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 rounded-xl bg-white p-5 shadow-sm">
        <dt className="text-slate-500">Penulis</dt><dd>{buku.penulis}</dd>
        <dt className="text-slate-500">Penerbit</dt><dd>{buku.penerbit}</dd>
        <dt className="text-slate-500">Tahun terbit</dt><dd>{buku.tahun}</dd>
        <dt className="text-slate-500">Kategori</dt><dd>{buku.kategori ?? "Tanpa kategori"}</dd>
        <dt className="text-slate-500">Stok</dt><dd>{buku.stok === 0 ? "Habis" : buku.stok}</dd>
      </dl>
      <div className="mt-4 flex items-center gap-4">
        <Link href={`/buku/${buku.id}/ubah`} className="text-indigo-700 hover:underline">Ubah</Link>
        <TombolHapus action={hapusBukuAction} id={buku.id} nama={buku.judul} />
        <Link href="/buku" className="text-slate-600 hover:underline">Kembali ke daftar buku</Link>
      </div>
    </>
  );
}
