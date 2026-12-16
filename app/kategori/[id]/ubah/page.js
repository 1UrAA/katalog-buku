import { Suspense } from "react";
import { notFound } from "next/navigation";
import FormKategori from "@/components/FormKategori";
import { ambilKategoriById } from "@/lib/repo-buku";
import { ubahKategoriAction } from "../../actions";
import Memuat from "@/components/Memuat";

export const metadata = { title: "Ubah Kategori · Katalog Buku" };

// Menampilkan halaman edit dan placeholder selama data kategori diambil.
export default function HalamanUbahKategori({ params }) {
  return <div><h1 className="mb-4 text-2xl font-bold">Ubah Kategori</h1><Suspense fallback={<Memuat />}><IsiFormUbahKategori params={params} /></Suspense></div>;
}

// Memeriksa id, mengambil kategori, lalu mengikat id ke aksi simpan perubahan.
async function IsiFormUbahKategori({ params }) {
  const { id } = await params;
  if (!/^\d+$/.test(id) || Number(id) < 1) notFound();
  const kategori = await ambilKategoriById(Number(id));
  if (!kategori) notFound();
  const action = ubahKategoriAction.bind(null, Number(id));

  return <FormKategori action={action} kategori={kategori} />;
}
