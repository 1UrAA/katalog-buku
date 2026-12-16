"use client";

// Menampilkan tombol hapus yang meminta konfirmasi sebelum mengirim form ke server.
export default function TombolHapus({ action, id, nama }) {
  // Membatalkan penghapusan jika pengguna memilih Batal pada dialog konfirmasi.
  function konfirmasi(event) {
    if (!window.confirm(`Hapus “${nama}”?`)) event.preventDefault();
  }

  return (
    <form action={action} onSubmit={konfirmasi} className="inline">
      <input type="hidden" name="id" value={id} />
      <button type="submit" className="text-red-700 hover:underline">Hapus</button>
    </form>
  );
}
