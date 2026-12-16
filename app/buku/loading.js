// Fallback otomatis Next.js saat konten halaman buku sedang dimuat.
export default function LoadingBuku() {
  return <p role="status" className="rounded-xl bg-white p-5 text-slate-500 shadow-sm">Memuat data buku...</p>;
}
