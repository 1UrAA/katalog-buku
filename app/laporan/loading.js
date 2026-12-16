// Fallback untuk rute laporan saat data stok dan kategori sedang diambil.
export default function LoadingLaporan() {
  return <p role="status" className="rounded-xl bg-white p-5 text-slate-500 shadow-sm">Memuat laporan stok...</p>;
}
