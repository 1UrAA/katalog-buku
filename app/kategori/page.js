import { Suspense } from "react";
import { ambilKategoriDenganJumlah } from "@/lib/repo-buku";
import Link from "next/link";
import Pesan from "@/components/Pesan";
import TombolHapus from "@/components/TombolHapus";
import { hapusKategoriAction } from "./actions";
import Memuat from "@/components/Memuat";

export const metadata = { title: "Kategori · Katalog Buku" };

// Membungkus data kategori dengan Suspense agar navigasi dapat menampilkan fallback.
export default function HalamanKategori({ searchParams }) {
  return <Suspense fallback={<Memuat />}><IsiHalamanKategori searchParams={searchParams} /></Suspense>;
}

// Mengambil kategori beserta jumlah buku dan menampilkan aksi CRUD.
async function IsiHalamanKategori({ searchParams }) {
  const params = await searchParams;
  const pesan = typeof params?.pesan === "string" ? params.pesan : "";
  const galat = typeof params?.galat === "string" ? params.galat : "";
  const kategori = await ambilKategoriDenganJumlah();
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Kategori</h1>
        <Link href="/kategori/tambah" className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white hover:bg-indigo-800">Tambah Kategori</Link>
      </div>
      <Pesan pesan={pesan} galat={galat} />
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-100"><tr><th className="px-4 py-3">Nama</th><th className="px-4 py-3">Keterangan</th><th className="px-4 py-3">Jumlah buku</th><th className="px-4 py-3">Aksi</th></tr></thead>
          <tbody>{kategori.map((item) => <tr key={item.id} className="border-t border-slate-200"><td className="px-4 py-3">{item.nama}</td><td className="px-4 py-3">{item.keterangan || "-"}</td><td className="px-4 py-3">{item.jumlah_buku}</td><td className="whitespace-nowrap px-4 py-3"><Link href={`/kategori/${item.id}/ubah`} className="mr-3 text-indigo-700 hover:underline">Ubah</Link><TombolHapus action={hapusKategoriAction} id={item.id} nama={item.nama} /></td></tr>)}</tbody>
          {kategori.length === 0 && <tbody><tr><td colSpan={4} className="px-4 py-6 text-center text-slate-500">Belum ada kategori.</td></tr></tbody>}
        </table>
      </div>
    </div>
  );
}
