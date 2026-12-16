import { ambilBukuById, hapusBuku, ubahBuku } from "@/lib/repo-buku";
import { validasiBuku } from "@/lib/validasi-buku";

// Memastikan parameter URL adalah id angka positif sebelum dipakai query.
const idValid = (id) => /^\d+$/.test(String(id)) && Number(id) > 0;

// API PUT untuk mengubah buku berdasarkan id.
export async function PUT(request, { params }) {
  const { id } = await params;
  if (!idValid(id)) return Response.json({ error: "Buku tidak ditemukan." }, { status: 404 });
  let input;
  try { input = await request.json(); } catch {
    return Response.json({ error: "Data yang dikirim tidak valid." }, { status: 400 });
  }
  const hasil = validasiBuku(input);
  if (hasil.error) return Response.json({ error: hasil.error }, { status: 400 });
  try {
    const buku = await ubahBuku(Number(id), hasil.data);
    return buku ? Response.json(buku) : Response.json({ error: "Buku tidak ditemukan." }, { status: 404 });
  } catch (error) {
    console.error("PUT /api/books/[id]:", error);
    const kategoriTidakAda = error.code === "ER_NO_REFERENCED_ROW_2";
    return Response.json({ error: kategoriTidakAda ? "Kategori yang dipilih tidak ditemukan." : "Gagal memperbarui buku di database." }, { status: kategoriTidakAda ? 400 : 500 });
  }
}

// API DELETE untuk menghapus buku berdasarkan id.
export async function DELETE(_request, { params }) {
  const { id } = await params;
  if (!idValid(id)) return Response.json({ error: "Buku tidak ditemukan." }, { status: 404 });
  try {
    const berhasil = await hapusBuku(Number(id));
    return berhasil ? Response.json({ berhasil: true }) : Response.json({ error: "Buku tidak ditemukan." }, { status: 404 });
  } catch (error) {
    console.error("DELETE /api/books/[id]:", error);
    return Response.json({ error: "Gagal menghapus buku dari database." }, { status: 500 });
  }
}
