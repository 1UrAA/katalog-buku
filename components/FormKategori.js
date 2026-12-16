"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { skemaKategori } from "@/lib/validasi-kategori";

// Form tambah/edit kategori; nilai awal diisi saat form digunakan untuk mengubah data.
export default function FormKategori({ action, kategori }) {
  const [galatServer, setGalatServer] = useState("");
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(skemaKategori),
    defaultValues: { nama: kategori?.nama ?? "", keterangan: kategori?.keterangan ?? "" },
  });

  // Memanggil Server Action setelah validasi browser dan menampilkan pesan kegagalan.
  async function kirim(data) {
    setGalatServer("");
    const hasil = await action(data);
    if (hasil?.galatKolom) {
      for (const [kolom, pesan] of Object.entries(hasil.galatKolom)) setError(kolom, { message: pesan });
    }
    if (hasil?.galat) setGalatServer(hasil.galat);
  }

  return (
    <form onSubmit={handleSubmit(kirim)} noValidate className="max-w-xl space-y-4 rounded-xl bg-white p-5 shadow-sm">
      {galatServer && <p role="alert" className="rounded-lg bg-red-100 px-4 py-2 text-red-800">{galatServer}</p>}
      <div>
        <label htmlFor="nama" className="block font-medium">Nama kategori</label>
        <input id="nama" {...register("nama")} maxLength={50} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
        {errors.nama && <p className="mt-1 text-sm text-red-700">{errors.nama.message}</p>}
      </div>
      <div>
        <label htmlFor="keterangan" className="block font-medium">Keterangan</label>
        <textarea id="keterangan" {...register("keterangan")} maxLength={200} rows={4} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2" />
        {errors.keterangan && <p className="mt-1 text-sm text-red-700">{errors.keterangan.message}</p>}
      </div>
      <div className="flex gap-3">
        <button type="submit" disabled={isSubmitting} className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white disabled:opacity-50">{isSubmitting ? "Menyimpan..." : "Simpan"}</button>
        <Link href="/kategori" className="px-4 py-2 text-slate-600 hover:underline">Batal</Link>
      </div>
    </form>
  );
}
