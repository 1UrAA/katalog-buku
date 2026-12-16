"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

// Menampilkan laporan jumlah stok dengan pilihan filter kategori dan kondisi stok.
export default function LaporanStok({ daftarBuku, daftarKategori }) {
  const [kategoriTerpilih, setKategoriTerpilih] = useState("semua");
  const [statusStok, setStatusStok] = useState("semua");

  // Menyaring baris berdasarkan dua pilihan dropdown, tanpa pencarian teks.
  const hasil = useMemo(() => daftarBuku.filter((buku) => {
    const cocokKategori = kategoriTerpilih === "semua" || String(buku.kategori_id) === kategoriTerpilih;
    const cocokStok = statusStok === "semua"
      || (statusStok === "tersedia" && buku.stok > 0)
      || (statusStok === "habis" && buku.stok === 0)
      || (statusStok === "menipis" && buku.stok > 0 && buku.stok <= 5);
    return cocokKategori && cocokStok;
  }), [daftarBuku, kategoriTerpilih, statusStok]);

  // Menghitung ringkasan hanya dari buku yang cocok dengan filter aktif.
  const totalStok = hasil.reduce((total, buku) => total + buku.stok, 0);
  const jumlahHabis = hasil.filter((buku) => buku.stok === 0).length;
  const jumlahMenipis = hasil.filter((buku) => buku.stok > 0 && buku.stok <= 5).length;

  return (
    <div className="space-y-5">
      <section className="grid gap-3 sm:grid-cols-3" aria-label="Ringkasan stok">
        <div className="rounded-xl bg-white p-4 shadow-sm"><p className="text-sm text-slate-500">Judul buku</p><p className="mt-1 text-2xl font-bold">{hasil.length}</p></div>
        <div className="rounded-xl bg-white p-4 shadow-sm"><p className="text-sm text-slate-500">Total stok</p><p className="mt-1 text-2xl font-bold">{totalStok}</p></div>
        <div className="rounded-xl bg-white p-4 shadow-sm"><p className="text-sm text-slate-500">Stok habis / menipis</p><p className="mt-1 text-2xl font-bold">{jumlahHabis} / {jumlahMenipis}</p></div>
      </section>

      <section className="flex flex-wrap items-end gap-4 rounded-xl bg-white p-4 shadow-sm" aria-label="Filter laporan">
        <label className="min-w-52 flex-1 text-sm font-medium">Kategori buku
          <select value={kategoriTerpilih} onChange={(event) => setKategoriTerpilih(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
            <option value="semua">Semua kategori</option>
            {daftarKategori.map((kategori) => <option key={kategori.id} value={kategori.id}>{kategori.nama}</option>)}
          </select>
        </label>
        <label className="min-w-52 flex-1 text-sm font-medium">Kondisi stok
          <select value={statusStok} onChange={(event) => setStatusStok(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2">
            <option value="semua">Semua kondisi</option>
            <option value="tersedia">Masih tersedia</option>
            <option value="menipis">Menipis (1-5)</option>
            <option value="habis">Habis (0)</option>
          </select>
        </label>
        <button type="button" onClick={() => { setKategoriTerpilih("semua"); setStatusStok("semua"); }} className="rounded-lg border border-slate-300 px-4 py-2 text-slate-700 hover:bg-slate-50">Atur Ulang</button>
      </section>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-100"><tr><th className="px-4 py-3">Judul</th><th className="px-4 py-3">Kategori</th><th className="px-4 py-3">Sisa stok</th><th className="px-4 py-3">Kondisi</th></tr></thead>
          <tbody>
            {hasil.map((buku) => <tr key={buku.id} className="border-t border-slate-200">
              <td className="px-4 py-3"><Link href={`/buku/${buku.id}`} className="font-medium text-indigo-700 hover:underline">{buku.judul}</Link></td>
              <td className="px-4 py-3">{buku.kategori ?? "-"}</td>
              <td className="px-4 py-3 font-semibold">{buku.stok}</td>
              <td className="px-4 py-3"><span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${buku.stok === 0 ? "bg-red-100 text-red-800" : buku.stok <= 5 ? "bg-amber-100 text-amber-800" : "bg-green-100 text-green-800"}`}>{buku.stok === 0 ? "Habis" : buku.stok <= 5 ? "Menipis" : "Aman"}</span></td>
            </tr>)}
            {hasil.length === 0 && <tr><td colSpan={4} className="px-4 py-8 text-center text-slate-500">Tidak ada buku untuk filter yang dipilih.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
