import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Katalog Buku",
  description: "Aplikasi sederhana untuk melihat dan mencari koleksi buku.",
};

// Membungkus semua halaman dengan bahasa, warna, navbar, dan area konten yang sama.
export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <header className="bg-indigo-700 text-white shadow-sm">
          <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-6 px-4 py-4">
            <Link href="/" className="mr-auto text-red-500 text-lg font-bold">Katalog Buku</Link>
            <Link href="/buku" className="hover:underline">Buku</Link>
            <Link href="/kategori" className="hover:underline">Kategori</Link>
            <Link href="/laporan" className="hover:underline">Laporan Stok</Link>
            <Link href="/tentang" className="hover:underline">Tentang</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
