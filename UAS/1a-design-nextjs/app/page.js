
"use client";

import { useEffect, useState } from "react";

const menus = [
  {
    nama: "Gudeg Basah",
    gambar: "gudeg-basah.jpg",
    deskripsi: "Gudeg dengan kuah santan yang lebih banyak sehingga memiliki tekstur lebih lembut dan gurih.",
  },
  {
    nama: "Gudeg Kering",
    gambar: "gudeg-kering.jpg",
    deskripsi: "Gudeg dengan kuah yang lebih sedikit dan memiliki rasa manis yang khas.",
  },
  {
    nama: "Gudeg Ayam",
    gambar: "gudeg-ayam.jpg",
    deskripsi: "Sajian Gudeg yang dilengkapi dengan potongan ayam berbumbu.",
  },
  {
    nama: "Gudeg Telur",
    gambar: "gudeg-telur.jpg",
    deskripsi: "Gudeg yang disajikan bersama telur yang dimasak dengan bumbu khas.",
  },
  {
    nama: "Gudeg Krecek",
    gambar: "gudeg-krecek.jpg",
    deskripsi: "Gudeg yang disajikan dengan sambal krecek bercita rasa gurih dan pedas.",
  },
  {
    nama: "Gudeg Ayam Kampung",
    gambar: "gudeg-ayam-kampung.jpg",
    deskripsi: "Gudeg dengan pelengkap ayam kampung yang dimasak menggunakan bumbu khas.",
  },
  {
    nama: "Gudeg Komplit",
    gambar: "gudeg-komplit.jpg",
    deskripsi: "Sajian Gudeg lengkap dengan nasi, ayam, telur, tahu, tempe dan krecek.",
  },
  {
    nama: "Gudeg Areh",
    gambar: "gudeg-areh.jpg",
    deskripsi: "Gudeg dengan tambahan areh atau kuah santan kental sebagai pelengkap.",
  },
  {
    nama: "Gudeg Tahu Tempe",
    gambar: "gudeg-tahu-tempe.jpg",
    deskripsi: "Gudeg yang disajikan bersama tahu dan tempe sebagai pelengkap.",
  },
];

const rekomendasi = [
  {
    nama: "Gudeg Komplit",
    gambar: "gudeg-komplit.jpg",
    deskripsi: "Sajian lengkap dengan nasi, ayam, telur, tahu, tempe, dan krecek untuk menikmati beragam rasa Gudeg sekaligus.",
  },
  {
    nama: "Gudeg Ayam",
    gambar: "gudeg-ayam.jpg",
    deskripsi: "Gudeg manis khas Jogja berpadu dengan ayam berbumbu yang dimasak hingga meresap.",
  },
  {
    nama: "Gudeg Krecek",
    gambar: "gudeg-krecek.jpg",
    deskripsi: "Sambal krecek gurih dan pedas yang melengkapi rasa manis Gudeg.",
  },
];

const pertanyaan = [
  {
    tanya: "Apa itu Gudeg?",
    jawab: "Gudeg adalah makanan khas Yogyakarta yang dibuat dari nangka muda dan dimasak dengan bumbu khas.",
  },
  {
    tanya: "Apa saja pelengkap Gudeg?",
    jawab: "Gudeg biasanya dapat disajikan bersama nasi, telur, ayam, tahu, tempe, dan sambal krecek.",
  },
  {
    tanya: "Apa rasa Gudeg?",
    jawab: "Gudeg dikenal memiliki rasa manis, gurih, dan dapat dipadukan dengan sambal krecek yang pedas.",
  },
  {
    tanya: "Mengapa Gudeg identik dengan Yogyakarta?",
    jawab: "Gudeg telah lama menjadi salah satu kuliner yang dikenal sebagai makanan khas Yogyakarta.",
  },
];

export default function Home() {
  const [pencarian, setPencarian] = useState("");
  const [filter, setFilter] = useState("semua");
  const [faqAktif, setFaqAktif] = useState(null);
  const [nama, setNama] = useState("");
  const [rating, setRating] = useState(0);
  const [isiUlasan, setIsiUlasan] = useState("");
  const [ulasan, setUlasan] = useState([]);

  useEffect(() => {
  try {
    const data = JSON.parse(
      localStorage.getItem("ulasanGudeg") || "[]"
    );

    if (Array.isArray(data)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUlasan(data);
    }
  } catch {
    // Data ulasan tidak tersedia, gunakan daftar kosong.
  }
}, []);

  const menuTampil = menus.filter((menu) => {
    const cocokNama = menu.nama
      .toLowerCase()
      .includes(pencarian.toLowerCase());

    const cocokKategori =
      filter === "semua" || filter === "gudeg";

    return cocokNama && cocokKategori;
  });

  function tambahUlasan(e) {
    e.preventDefault();

    if (!nama.trim() || !isiUlasan.trim() || rating === 0) {
      alert("Lengkapi nama, rating, dan ulasan terlebih dahulu.");
      return;
    }

    const ulasanBaru = {
      id: Date.now(),
      nama: nama.trim(),
      rating,
      isi: isiUlasan.trim(),
    };

    const dataBaru = [ulasanBaru, ...ulasan];

    setUlasan(dataBaru);
    localStorage.setItem("ulasanGudeg", JSON.stringify(dataBaru));

    setNama("");
    setRating(0);
    setIsiUlasan("");

    alert("Ulasan berhasil ditambahkan!");
  }

  function hapusUlasan(id) {
    if (!confirm("Yakin ingin menghapus ulasan ini?")) return;

    const dataBaru = ulasan.filter((item) => item.id !== id);
    setUlasan(dataBaru);
    localStorage.setItem("ulasanGudeg", JSON.stringify(dataBaru));
  }

  return (
    <>
      <nav className="navbar">
        <div className="logo">Gudeg Jogja</div>
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#tentang">Tentang Gudeg</a></li>
          <li><a href="#sejarah">Sejarah</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#ulasan">Ulasan</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <p className="subjudul">Kuliner Khas Yogyakarta</p>
          <h1>Gudeg Yogyakarta</h1>
          <p>
            Mengenal cita rasa, sejarah, dan berbagai macam
            sajian Gudeg khas Yogyakarta.
          </p>
          <a href="#menu" className="btn">Lihat Menu</a>
        </div>
      </section>

      <section id="tentang" className="section">
        <div className="judul-section">
          <p>Tentang Kuliner Nusantara</p>
          <h2>Gudeg Yogyakarta</h2>
        </div>

        <div className="tentang-container">
          <div className="tentang-image">
            <img src="/assets/gudeg-komplit.jpg" alt="Gudeg Yogyakarta" />
          </div>

          <div className="tentang-text">
            <h3>Apa Itu Gudeg?</h3>
            <p>
              Gudeg merupakan salah satu makanan khas yang sangat
              identik dengan Yogyakarta. Makanan ini berbahan dasar
              nangka muda yang dimasak dengan berbagai bumbu dan
              santan hingga menghasilkan rasa yang khas.
            </p>
            <p>
              Gudeg biasanya disajikan bersama nasi, telur, ayam,
              tahu, tempe, dan sambal krecek. Perpaduan rasa manis,
              gurih, dan pedas menjadi ciri khas hidangan ini.
            </p>
          </div>
        </div>
      </section>

      <section className="info-section">
        <div className="info-card">
          <div className="info-icon">🍃</div>
          <h3>Bahan Utama</h3>
          <p>Nangka muda yang dimasak dengan bumbu khas dan santan.</p>
        </div>

        <div className="info-card">
          <div className="info-icon">🥚</div>
          <h3>Pelengkap</h3>
          <p>Telur, ayam, tahu, tempe dan sambal krecek menjadi pelengkap Gudeg.</p>
        </div>

        <div className="info-card">
          <div className="info-icon">🏛️</div>
          <h3>Khas Yogyakarta</h3>
          <p>Gudeg menjadi salah satu kuliner yang sangat dikenal dari Yogyakarta.</p>
        </div>
      </section>

      <section id="sejarah" className="section sejarah-section">
        <div className="judul-section">
          <p>Cerita Kuliner</p>
          <h2>Sejarah Gudeg</h2>
        </div>

        <div className="sejarah-content">
          <p>
            Gudeg telah menjadi bagian dari kehidupan kuliner
            masyarakat Yogyakarta sejak lama. Proses memasak
            nangka muda dengan santan dan berbagai bumbu
            menghasilkan cita rasa yang khas.
          </p>
          <p>
            Seiring perkembangan zaman, Gudeg memiliki berbagai
            variasi penyajian. Ada Gudeg basah, Gudeg kering,
            Gudeg dengan ayam, telur, tahu, tempe, hingga
            sambal krecek.
          </p>
          <p>
            Saat ini Gudeg dapat ditemukan di berbagai tempat
            di Yogyakarta dan menjadi salah satu kuliner yang
            sering dicari oleh wisatawan.
          </p>
        </div>
      </section>

      <section id="menu" className="section">
        <div className="judul-section">
          <p>Pilihan Sajian</p>
          <h2>Menu Gudeg</h2>
        </div>

        <div className="filter-container">
          <input
            type="text"
            placeholder="Cari menu Gudeg..."
            value={pencarian}
            onChange={(e) => setPencarian(e.target.value)}
          />

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="semua">Semua Menu</option>
            <option value="gudeg">Semua Gudeg</option>
          </select>
        </div>

        <div className="menu-container">
          {menuTampil.map((menu) => (
            <div className="menu-card" key={menu.nama}>
              <img src={`/assets/${menu.gambar}`} alt={menu.nama} />
              <div className="menu-content">
                <h3>{menu.nama}</h3>
                <p>{menu.deskripsi}</p>
              </div>
            </div>
          ))}
        </div>

        {menuTampil.length === 0 && (
          <p className="menu-tidak-ada">Menu tidak ditemukan.</p>
        )}
      </section>

      <section id="rekomendasi" className="section rekomendasi-section">
        <div className="judul-section">
          <p>Pilihan Gudeg yang Wajib Dicoba</p>
          <h2>Rekomendasi Menu</h2>
        </div>

        <div className="rekomendasi-container">
          {rekomendasi.map((menu) => (
            <article className="rekomendasi-card" key={menu.nama}>
              <div className="rekomendasi-image">
                <img
                  src={`/assets/${menu.gambar}`}
                  alt={menu.nama}
                  loading="lazy"
                />
                <span className="rekomendasi-badge">Rekomendasi</span>
              </div>

              <div className="rekomendasi-content">
                <div className="rekomendasi-rating">
                  <span className="rating-stars" role="img" aria-label="5 dari 5 bintang">
                    ★★★★★
                  </span>
                </div>
                <h3>{menu.nama}</h3>
                <p>{menu.deskripsi}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="section faq-section">
        <div className="judul-section">
          <p>Pertanyaan Umum</p>
          <h2>FAQ</h2>
        </div>

        <div className="faq-container">
          {pertanyaan.map((item, index) => (
            <div className="faq-item" key={index}>
              <button
                type="button"
                className="faq-question"
                onClick={() =>
                  setFaqAktif(faqAktif === index ? null : index)
                }
                aria-expanded={faqAktif === index}
              >
                {item.tanya}
                <span>{faqAktif === index ? "−" : "+"}</span>
              </button>

              {faqAktif === index && (
                <div className="faq-answer">
                  <p>{item.jawab}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="ulasan" className="section ulasan-section">
        <div className="judul-section">
          <p>Pendapat Pengunjung</p>
          <h2>Ulasan</h2>
        </div>

        <form className="ulasan-form" onSubmit={tambahUlasan}>
          <h3>Tambahkan Ulasan</h3>

          <input
            type="text"
            placeholder="Nama kamu"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />

          <div className="rating-container">
            <p>Rating:</p>

            <div className="stars">
              {[1, 2, 3, 4, 5].map((angka) => (
                <button
                  type="button"
                  className="star"
                  key={angka}
                  onClick={() => setRating(angka)}
                  aria-label={`Rating ${angka}`}
                  style={{
                    color: angka <= rating ? "#f5a623" : "#aaa",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "28px",
                  }}
                >
                  ★
                </button>
              ))}
            </div>

            <p>{rating ? `${rating} dari 5 bintang` : "Belum memilih rating"}</p>
          </div>

          <textarea
            rows="5"
            placeholder="Tulis ulasan kamu..."
            value={isiUlasan}
            onChange={(e) => setIsiUlasan(e.target.value)}
          />

          <button type="submit" id="tambahUlasan">
            Tambah Ulasan
          </button>
        </form>

        <div className="daftar-ulasan">
          {ulasan.map((item) => (
            <div className="ulasan-card" key={item.id}>
              <h3>{item.nama}</h3>
              <p className="rating-stars">{"★".repeat(item.rating)}</p>
              <p>{item.isi}</p>
              <button type="button" onClick={() => hapusUlasan(item.id)}>
                Hapus Ulasan
              </button>
            </div>
          ))}

          {ulasan.length === 0 && (
            <p>Belum ada ulasan. Jadilah yang pertama memberikan ulasan!</p>
          )}
        </div>
      </section>

      <footer>
        <h3>Gudeg Yogyakarta</h3>
        <p>Website kuliner Nusantara - Gudeg Yogyakarta</p>
        <p>© 2026 Gudeg Jogja</p>
      </footer>
    </>
  );
}
