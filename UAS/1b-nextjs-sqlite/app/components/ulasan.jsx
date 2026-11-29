
"use client";

import { useEffect, useState } from "react";

export default function Ulasan() {
  const [ulasan, setUlasan] = useState([]);
  const [nama, setNama] = useState("");
  const [komentar, setKomentar] = useState("");
  const [rating, setRating] = useState(5);
  const [pesan, setPesan] = useState("");
  const [loading, setLoading] = useState(false);

  async function ambilUlasan() {
    const response = await fetch("/api/ulasan");
    const data = await response.json();
    if (response.ok) setUlasan(data);
  }

  useEffect(() => {
  // eslint-disable-next-line react-hooks/set-state-in-effect
  ambilUlasan();
}, []);

  async function kirimUlasan(e) {
    e.preventDefault();
    setLoading(true);
    setPesan("");

    try {
      const response = await fetch("/api/ulasan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nama, komentar, rating }),
      });

      const data = await response.json();

      if (!response.ok) {
        setPesan(data.message || "Gagal mengirim ulasan.");
        return;
      }

      setNama("");
      setKomentar("");
      setRating(5);
      setPesan("Ulasan berhasil ditambahkan!");
      await ambilUlasan();
    } catch {
      setPesan("Terjadi kesalahan saat mengirim ulasan.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="ulasan" className="section">
      <div className="judul-section">
        <p>Pendapat Pengunjung</p>
        <h2>Ulasan Pelanggan</h2>
      </div>

      <form className="form-ulasan" onSubmit={kirimUlasan}>
        <label>Nama</label>
        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          required
          maxLength={100}
          placeholder="Masukkan nama"
        />

        <label>Rating</label>
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
        >
          {[5, 4, 3, 2, 1].map((nilai) => (
            <option key={nilai} value={nilai}>
              {"⭐".repeat(nilai)} ({nilai})
            </option>
          ))}
        </select>

        <label>Komentar</label>
        <textarea
          value={komentar}
          onChange={(e) => setKomentar(e.target.value)}
          required
          maxLength={1000}
          placeholder="Tulis ulasan kamu..."
        />

        <button type="submit" disabled={loading}>
          {loading ? "Mengirim..." : "Kirim Ulasan"}
        </button>

        {pesan && <p role="status">{pesan}</p>}
      </form>

      <div className="daftar-ulasan">
        {ulasan.map((item) => (
          <article className="ulasan-card" key={item.id}>
            <h3>{item.nama}</h3>
            <p>{"⭐".repeat(item.rating)}</p>
            <p>{item.komentar}</p>
            <small>{item.created_at}</small>
          </article>
        ))}

        {ulasan.length === 0 && (
          <p>Belum ada ulasan. Jadilah yang pertama!</p>
        )}
      </div>
    </section>
  );
}
