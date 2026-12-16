import FormKategori from "@/components/FormKategori";
import { tambahKategoriAction } from "../actions";

export const metadata = { title: "Tambah Kategori · Katalog Buku" };

// Menampilkan form untuk menambahkan kategori baru.
export default function HalamanTambahKategori() {
  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Tambah Kategori</h1>
      <FormKategori action={tambahKategoriAction} />
    </div>
  );
}
