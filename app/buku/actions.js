"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hapusBuku, tambahBuku, ubahBuku } from "@/lib/repo-buku";
import { skemaBuku } from "@/lib/validasi-buku";

// Memvalidasi ulang data di server, karena data dari browser tidak boleh langsung dipercaya.
function periksa(input) {
  const hasil = skemaBuku.safeParse(input);
  if (hasil.success) return { data: hasil.data };
  return { galatKolom: Object.fromEntries(hasil.error.issues.map((isu) => [isu.path[0], isu.message])) };
}

// Server Action untuk menyimpan buku baru dan memperbarui daftar setelah berhasil.
export async function tambahBukuAction(input) {
  const hasil = periksa(input);
  if (hasil.galatKolom) return hasil;
  try {
    await tambahBuku(hasil.data);
  } catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") return { galatKolom: { kategori_id: "Kategori tidak ditemukan." } };
    return { galat: "Buku gagal disimpan. Periksa koneksi database." };
  }
  revalidatePath("/buku");
  revalidatePath("/kategori");
  redirect("/buku?pesan=Buku%20berhasil%20ditambahkan.");
}

// Server Action untuk menyimpan perubahan pada buku yang sudah ada.
export async function ubahBukuAction(id, input) {
  const hasil = periksa(input);
  if (hasil.galatKolom) return hasil;
  try {
    const buku = await ubahBuku(id, hasil.data);
    if (!buku) return { galat: "Buku tidak ditemukan." };
  } catch (error) {
    if (error.code === "ER_NO_REFERENCED_ROW_2") return { galatKolom: { kategori_id: "Kategori tidak ditemukan." } };
    return { galat: "Buku gagal diperbarui. Periksa koneksi database." };
  }
  revalidatePath("/buku");
  revalidatePath("/kategori");
  revalidatePath(`/buku/${id}`);
  redirect(`/buku/${id}?pesan=Data%20buku%20diperbarui.`);
}

// Server Action untuk menghapus buku dari formulir konfirmasi.
export async function hapusBukuAction(formData) {
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) redirect("/buku?galat=Data%20buku%20tidak%20ditemukan.");
  let berhasil = false;
  try {
    berhasil = await hapusBuku(id);
  } catch {
    redirect("/buku?galat=Buku%20gagal%20dihapus.");
  }
  if (!berhasil) redirect("/buku?galat=Data%20buku%20tidak%20ditemukan.");
  revalidatePath("/buku");
  revalidatePath("/kategori");
  redirect("/buku?pesan=Buku%20berhasil%20dihapus.");
}
