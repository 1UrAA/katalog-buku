"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hapusKategori, tambahKategori, ubahKategori } from "@/lib/repo-buku";
import { skemaKategori } from "@/lib/validasi-kategori";

// Memastikan isian kategori memenuhi aturan Zod sebelum query dijalankan.
function periksa(data) {
  const hasil = skemaKategori.safeParse(data);
  if (hasil.success) return { data: hasil.data };
  return { galatKolom: Object.fromEntries(hasil.error.issues.map((isu) => [isu.path[0], isu.message])) };
}

// Server Action untuk menambah kategori, lalu memuat ulang halaman kategori.
export async function tambahKategoriAction(input) {
  const hasil = periksa(input);
  if (hasil.galatKolom) return hasil;
  try {
    await tambahKategori(hasil.data);
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return { galatKolom: { nama: "Nama kategori sudah ada." } };
    return { galat: "Kategori gagal disimpan. Periksa koneksi database." };
  }
  revalidatePath("/kategori");
  redirect("/kategori?pesan=Kategori%20berhasil%20ditambahkan.");
}

// Server Action untuk mengubah kategori yang dipilih.
export async function ubahKategoriAction(id, input) {
  const hasil = periksa(input);
  if (hasil.galatKolom) return hasil;
  try {
    const kategori = await ubahKategori(id, hasil.data);
    if (!kategori) return { galat: "Kategori tidak ditemukan." };
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") return { galatKolom: { nama: "Nama kategori sudah ada." } };
    return { galat: "Kategori gagal diperbarui. Periksa koneksi database." };
  }
  revalidatePath("/kategori");
  revalidatePath("/buku");
  redirect("/kategori?pesan=Kategori%20berhasil%20diperbarui.");
}

// Server Action untuk menghapus kategori dan menangani kasus kategori masih digunakan buku.
export async function hapusKategoriAction(formData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) redirect("/kategori?galat=Kategori%20tidak%20ditemukan.");
  let berhasil = false;
  let kodeGalat = "";
  try {
    berhasil = await hapusKategori(id);
  } catch (error) {
    kodeGalat = error.code;
  }
  if (kodeGalat === "ER_ROW_IS_REFERENCED_2") redirect("/kategori?galat=Kategori%20masih%20dipakai%20buku%2C%20tidak%20bisa%20dihapus.");
  if (kodeGalat) redirect("/kategori?galat=Kategori%20gagal%20dihapus.");
  if (!berhasil) redirect("/kategori?galat=Kategori%20tidak%20ditemukan.");
  revalidatePath("/kategori");
  redirect("/kategori?pesan=Kategori%20berhasil%20dihapus.");
}
