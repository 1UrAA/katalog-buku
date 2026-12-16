import { Suspense } from "react";
import { ambilSemuaBuku } from "@/lib/repo-buku";
import TabelBuku from "@/components/TabelBuku";
import Link from "next/link";
import Pesan from "@/components/Pesan";
import { hapusBukuAction } from "./actions";
import Memuat from "@/components/Memuat";

export const metadata = { title: "Buku · Katalog Buku" };

// Menyediakan halaman daftar dan batas Suspense agar halaman tidak menunggu query database.
export default function HalamanBuku({ searchParams }) {
  return <Suspense fallback={<Memuat />}><IsiHalamanBuku searchParams={searchParams} /></Suspense>;
}

// Mengambil data buku di server dan menyusun daftar, notifikasi, serta tombol tambah.
async function IsiHalamanBuku({ searchParams }) {
  const params = await searchParams;
  const buku = await ambilSemuaBuku();
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Buku</h1>
        <Link href="/buku/tambah" className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white hover:bg-indigo-800">Tambah Buku</Link>
      </div>
      <Pesan pesan={typeof params?.pesan === "string" ? params.pesan : ""} galat={typeof params?.galat === "string" ? params.galat : ""} />
      <TabelBuku daftarBuku={buku} hapusBuku={hapusBukuAction} />
    </div>
  );
}
