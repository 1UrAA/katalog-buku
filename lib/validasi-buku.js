import { z } from "zod";

// Tahun saat ini menjadi batas maksimum tahun terbit yang boleh dimasukkan.
const tahunIni = new Date().getFullYear();

// Aturan validasi buku yang dipakai di browser dan diperiksa ulang di server.
export const skemaBuku = z.object({
  judul: z.string().trim().min(1, "Judul wajib diisi.").max(150, "Judul maksimal 150 karakter."),
  penulis: z.string().trim().min(1, "Penulis wajib diisi.").max(100, "Penulis maksimal 100 karakter."),
  penerbit: z.string().trim().min(1, "Penerbit wajib diisi.").max(100, "Penerbit maksimal 100 karakter."),
  tahun: z.coerce.number({ error: "Tahun harus berupa angka." }).int("Tahun harus bilangan bulat.").min(1000, "Tahun harus antara 1000 dan " + tahunIni + ".").max(tahunIni, `Tahun harus antara 1000 dan ${tahunIni}.`),
  stok: z.coerce.number({ error: "Stok harus berupa angka." }).int("Stok harus bilangan bulat.").min(0, "Stok tidak boleh negatif."),
  kategori_id: z.coerce.number({ error: "Kategori wajib dipilih." }).int().positive("Kategori wajib dipilih."),
});

// Memeriksa data buku dan mengembalikan data bersih atau pesan kesalahan pertama.
export function validasiBuku(input) {
  const hasil = skemaBuku.safeParse(input);
  if (hasil.success) return { data: hasil.data };
  return { error: hasil.error.issues[0]?.message ?? "Data buku tidak valid." };
}
