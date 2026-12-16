import { z } from "zod";

// Mengatur syarat nama dan keterangan sebelum kategori disimpan ke database.
export const skemaKategori = z.object({
  nama: z.string().trim().min(1, "Nama kategori wajib diisi.").max(50, "Nama kategori maksimal 50 karakter."),
  keterangan: z.string().trim().max(200, "Keterangan maksimal 200 karakter.").transform((nilai) => nilai || null),
});
