import { ambilSemuaBuku, tambahBuku } from "@/lib/repo-buku";
import { validasiBuku } from "@/lib/validasi-buku";

// API GET untuk mengambil seluruh buku dari MySQL dalam format JSON.
export async function GET() {
  try {
    return Response.json(await ambilSemuaBuku());
  } catch (error) {
    console.error("GET /api/books:", error);
    return Response.json({ error: "Gagal mengambil buku dari database." }, { status: 500 });
  }
}

// API POST untuk memvalidasi lalu menyimpan buku baru ke MySQL.
export async function POST(request) {
  let input;
  try { input = await request.json(); } catch {
    return Response.json({ error: "Data yang dikirim tidak valid." }, { status: 400 });
  }
  const hasil = validasiBuku(input);
  if (hasil.error) return Response.json({ error: hasil.error }, { status: 400 });
  try {
    return Response.json(await tambahBuku(hasil.data), { status: 201 });
  } catch (error) {
    console.error("POST /api/books:", error);
    const kategoriTidakAda = error.code === "ER_NO_REFERENCED_ROW_2";
    return Response.json({ error: kategoriTidakAda ? "Kategori yang dipilih tidak ditemukan." : "Gagal menyimpan buku ke database." }, { status: kategoriTidakAda ? 400 : 500 });
  }
}
