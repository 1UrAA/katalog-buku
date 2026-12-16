// Menampilkan satu pesan sukses atau galat dari hasil aksi server.
export default function Pesan({ pesan, galat }) {
  if (galat) return <p role="alert" className="mb-4 rounded-lg bg-red-100 px-4 py-2 text-red-800">{galat}</p>;
  if (pesan) return <p role="status" className="mb-4 rounded-lg bg-green-100 px-4 py-2 text-green-800">{pesan}</p>;
  return null;
}
