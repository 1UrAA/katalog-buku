import { Suspense } from "react";
import { notFound } from "next/navigation";
import FormBuku from "@/components/FormBuku";
import { ambilBukuById, ambilKategori } from "@/lib/repo-buku";
import { ubahBukuAction } from "../../actions";
import Memuat from "@/components/Memuat";

export const metadata = { title: "Ubah Buku · Katalog Buku" };

// Menampilkan halaman ubah buku dengan placeholder selama query berjalan.
export default function HalamanUbahBuku({ params }) {
  return <div><h1 className="mb-4 text-2xl font-bold">Ubah Buku</h1><Suspense fallback={<Memuat />}><IsiFormUbahBuku params={params} /></Suspense></div>;
}

// Mengambil buku dan kategori untuk mengisi form edit.
async function IsiFormUbahBuku({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) < 1) notFound();
  const [buku, daftarKategori] = await Promise.all([ambilBukuById(Number(id)), ambilKategori()]);
  if (!buku) notFound();
  return <FormBuku action={ubahBukuAction.bind(null, buku.id)} daftarKategori={daftarKategori} buku={buku} />;
}
