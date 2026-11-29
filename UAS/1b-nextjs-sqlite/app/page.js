
import db from "@/lib/db";
import Ulasan from "./components/ulasan";


export default function Home() {
  const menus = db
    .prepare("SELECT id, nama, harga, deskripsi, gambar FROM menu ORDER BY id ASC")
    .all();

  return (
    <>
      <nav className="navbar">
        <div className="logo">Gudeg Jogja</div>
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#tentang">Tentang Gudeg</a></li>
          <li><a href="#menu">Menu</a></li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <p className="subjudul">Kuliner Khas Yogyakarta</p>
          <h1>Gudeg Yogyakarta</h1>
          <p>
            Nikmati kelezatan kuliner khas Yogyakarta
            dengan berbagai pilihan menu Gudeg.
          </p>
          <a href="#menu" className="btn">Lihat Menu</a>
        </div>
      </section>

      <section id="tentang" className="section">
        <div className="judul-section">
          <p>Kuliner Nusantara</p>
          <h2>Tentang Gudeg</h2>
        </div>
        <div className="sejarah-content">
          <p>
            Gudeg merupakan makanan khas Yogyakarta yang
            terbuat dari nangka muda dan dimasak dengan
            bumbu serta santan hingga menghasilkan cita
            rasa manis dan gurih.
          </p>
        </div>
      </section>

      <section id="menu" className="section">
        <div className="judul-section">
          <p>Pilihan Sajian</p>
          <h2>Menu Gudeg</h2>
        </div>

        <div className="menu-container">
          {menus.map((menu) => (
            <div className="menu-card" key={menu.id}>
              <img
                src={`/assets/${menu.gambar}`}
                alt={menu.nama}
              />

              <div className="menu-content">
                <h3>{menu.nama}</h3>
                <p>{menu.deskripsi}</p>
                <strong>
                  Rp{Number(menu.harga).toLocaleString("id-ID")}
                </strong>
              </div>
            </div>
          ))}
        </div>

        {menus.length === 0 && (
          <p className="menu-tidak-ada">
            Belum ada menu tersedia.
          </p>
        )}
      </section>

        <Ulasan />

      <footer>
        <h3>Gudeg Yogyakarta</h3>
        <p>Website kuliner Nusantara - Gudeg Yogyakarta</p>
        <p>© 2026 Gudeg Jogja</p>
      </footer>
    </>
  );
}
