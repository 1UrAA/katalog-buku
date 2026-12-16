"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { skemaBuku } from "@/lib/validasi-buku";

// Menampilkan satu label, input, dan pesan validasi supaya bentuk form tetap konsisten.
function Kolom({ label, id, galat, children }) {
  return <div className="space-y-1"><label htmlFor={id} className="block font-medium">{label}</label>{children}{galat && <p className="text-sm text-red-700">{galat.message}</p>}</div>;
}

// Form tambah/edit buku; React Hook Form mengelola isian dan Zod memeriksa nilainya.
export default function FormBuku({ action, daftarKategori, buku }) {
  const [galatServer, setGalatServer] = useState("");
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(skemaBuku),
    defaultValues: {
      judul: buku?.judul ?? "",
      penulis: buku?.penulis ?? "",
      penerbit: buku?.penerbit ?? "-",
      tahun: buku?.tahun ?? "",
      stok: buku?.stok ?? 0,
      kategori_id: buku?.kategori_id ?? "",
    },
  });

  // Mengirim data valid ke Server Action dan menampilkan kesalahan dari server di kolom terkait.
  async function kirim(data) {
    setGalatServer("");
    const hasil = await action(data);
    if (hasil?.galatKolom) {
      for (const [kolom, pesan] of Object.entries(hasil.galatKolom)) setError(kolom, { message: pesan });
    }
    if (hasil?.galat) setGalatServer(hasil.galat);
  }

  const kelasInput = "w-full rounded-lg border border-slate-300 px-3 py-2";
  return (
    <form onSubmit={handleSubmit(kirim)} noValidate className="max-w-2xl space-y-4 rounded-xl bg-white p-5 shadow-sm">
      {galatServer && <p role="alert" className="rounded-lg bg-red-100 px-4 py-2 text-red-800">{galatServer}</p>}
      <Kolom label="Judul" id="judul" galat={errors.judul}><input id="judul" {...register("judul")} maxLength={150} className={kelasInput} /></Kolom>
      <Kolom label="Penulis" id="penulis" galat={errors.penulis}><input id="penulis" {...register("penulis")} maxLength={100} className={kelasInput} /></Kolom>
      <Kolom label="Penerbit" id="penerbit" galat={errors.penerbit}><input id="penerbit" {...register("penerbit")} maxLength={100} className={kelasInput} /></Kolom>
      <div className="grid gap-4 sm:grid-cols-2">
        <Kolom label="Tahun terbit" id="tahun" galat={errors.tahun}><input id="tahun" type="number" {...register("tahun")} className={kelasInput} /></Kolom>
        <Kolom label="Stok" id="stok" galat={errors.stok}><input id="stok" type="number" {...register("stok")} className={kelasInput} /></Kolom>
      </div>
      <Kolom label="Kategori" id="kategori_id" galat={errors.kategori_id}>
        <select id="kategori_id" {...register("kategori_id")} className={kelasInput}>
          <option value="">Pilih kategori</option>
          {daftarKategori.map((item) => <option key={item.id} value={item.id}>{item.nama}</option>)}
        </select>
      </Kolom>
      <div className="flex gap-3">
        <button type="submit" disabled={isSubmitting} className="rounded-lg bg-indigo-700 px-4 py-2 font-semibold text-white disabled:opacity-50">{isSubmitting ? "Menyimpan..." : "Simpan"}</button>
        <Link href="/buku" className="px-4 py-2 text-slate-600 hover:underline">Batal</Link>
      </div>
    </form>
  );
}
