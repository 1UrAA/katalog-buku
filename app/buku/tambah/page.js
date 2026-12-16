import { Suspense } from "react";
import FormBuku from "@/components/FormBuku";
import { ambilKategori } from "@/lib/repo-buku";
import { tambahBukuAction } from "../actions";
import Memuat from "@/components/Memuat";

export const metadata = { title: "Tambah Buku · Katalog Buku" };

// Menampilkan judul form tambah dan fallback selama pilihan kategori diambil.
export default function HalamanTambahBuku() {
  return <div><h1 className="mb-4 text-2xl font-bold">Tambah Buku</h1><Suspense fallback={<Memuat />}><IsiFormTambahBuku /></Suspense></div>;
}

// Memuat kategori dari database untuk pilihan pada form buku baru.
async function IsiFormTambahBuku() {
  const daftarKategori = await ambilKategori();
  return <FormBuku action={tambahBukuAction} daftarKategori={daftarKategori} />;
}
