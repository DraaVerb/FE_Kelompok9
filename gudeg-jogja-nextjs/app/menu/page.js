
import { prisma } from "@/lib/prisma";
import { AddToCart } from "../components";
import MenuImage from "../menu-image";

export const dynamic = "force-dynamic";

export default async function MenuPage() {
  const menus = await prisma.menu.findMany({
    orderBy: { nama: "asc" },
  });

  return (
    <main className="menuPage">
      <section className="menuContent">

        {/* JUDUL HALAMAN */}
        <div className="pageTitle">
          <p className="eyebrow">Pilihan Rasa</p>
          <h1>Daftar Menu</h1>
          <p>Pilih hidangan favoritmu.</p>
        </div>

        {/* JUMLAH MENU */}
        <div className="menuResult">
          Menampilkan {menus.length} menu
        </div>

        {/* DAFTAR KARTU MENU */}
        <div className="grid menuGrid">
          {menus.map((menu) => (
            <article className="menuCard" key={menu.id}>
              <div className="menuCardImage">
                <MenuImage
                  src={menu.gambar}
                  alt={menu.nama}
                />
              </div>

              <div className="cardBody">
                <h2>{menu.nama}</h2>

                <p>{menu.deskripsi}</p>

                <strong>{rupiah(menu.harga)}</strong>

                <AddToCart menu={menu} />
              </div>
            </article>
          ))}

          {menus.length === 0 && (
            <p className="emptyMenu">
              Belum ada menu tersedia.
            </p>
          )}
        </div>

      </section>
    </main>
  );
}

function rupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
