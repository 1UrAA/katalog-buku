"use client";

import { useState } from "react";
import Link from "next/link";

export default function TabelBuku({ daftarBuku }) {
  const [kata, setKata] = useState("");
  const hasil = daftarBuku.filter((buku) =>
    `${buku.judul} ${buku.penulis}`.toLowerCase().includes(kata.trim().toLowerCase()),
  );

  return (
    <>
      <label htmlFor="cari-buku" className="sr-only">Cari judul atau penulis</label>
      <input
        id="cari-buku"
        type="search"
        value={kata}
        onChange={(event) => setKata(event.target.value)}
        placeholder="Cari judul atau penulis"
        className="mb-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200"
      />
      <p aria-live="polite" className="mb-3 text-sm text-slate-600">{hasil.length} buku ditemukan</p>
      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-4 py-3">Judul</th>
              <th className="px-4 py-3">Penulis</th>
              <th className="px-4 py-3">Tahun</th>
              <th className="px-4 py-3">Kategori</th>
              <th className="px-4 py-3">Stok</th>
            </tr>
          </thead>
          <tbody>
            {hasil.map((buku) => (
              <tr key={buku.id} className="border-t border-slate-200">
                <td className="px-4 py-3"><Link href={`/buku/${buku.id}`} className="font-medium text-indigo-700 hover:underline">{buku.judul}</Link></td>
                <td className="px-4 py-3">{buku.penulis}</td>
                <td className="px-4 py-3">{buku.tahun}</td>
                <td className="px-4 py-3">{buku.kategori}</td>
                <td className="px-4 py-3">{buku.stok === 0 ? "Habis" : buku.stok}</td>
              </tr>
            ))}
            {hasil.length === 0 && <tr><td colSpan={5} className="px-4 py-6 text-center text-slate-500">Buku tidak ditemukan.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
