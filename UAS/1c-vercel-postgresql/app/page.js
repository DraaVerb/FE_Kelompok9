
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import MenuImage from "./menu-image";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await auth();

  // Pengunjung wajib login sebelum masuk ke website.
  if (!session?.user?.id) {
    redirect("/login");
  }

  const menus = await prisma.menu.findMany({
    where: { active: true },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  const isAdmin = session.user.role === "ADMIN";

  return (
    <main className="homePage">

      {/* HERO SECTION */}
      <section className="homeHero">
        <div className="homeHeroOverlay">
          <div className="homeHeroContent">
            <span className="homeBadge">
              ✦ KULINER KHAS YOGYAKARTA
            </span>

            <h1>
              Gudeg Jogja,
              <br />
              <span>Hangat Sampai Rumah.</span>
            </h1>

            <p>
              Nikmati kelezatan gudeg autentik dengan
              perpaduan rasa manis dan gurih khas
              Yogyakarta. Dibuat dengan cita rasa
              tradisional untuk menemani setiap momenmu.
            </p>

            <div className="homeHeroActions">
              <Link href="/menu" className="homePrimaryButton">
                Pesan Sekarang <span>→</span>
              </Link>

              <Link href="#tentang" className="homeSecondaryButton">
                Jelajahi Cerita Kami
              </Link>
            </div>

            <div className="homeHeroStats">
              <div>
                <strong>100%</strong>
                <span>Rasa Tradisional</span>
              </div>

              <div>
                <strong>Asli</strong>
                <span>Khas Yogyakarta</span>
              </div>

              <div>
                <strong>Fresh</strong>
                <span>Setiap Sajian</span>
              </div>
            </div>
          </div>
        </div>

        <div className="homeHeroDecoration">
          <span>GUDEG</span>
          <span>JOGJA</span>
        </div>
      </section>

      {/* KEUNGGULAN */}
      <section className="homeFeatures">
        <div className="homeFeature">
          <span>🍲</span>
          <div>
            <h3>Resep Tradisional</h3>
            <p>Menjaga cita rasa khas Jogja.</p>
          </div>
        </div>

        <div className="homeFeature">
          <span>🌿</span>
          <div>
            <h3>Bahan Berkualitas</h3>
            <p>Bahan pilihan untuk setiap sajian.</p>
          </div>
        </div>

        <div className="homeFeature">
          <span>🚚</span>
          <div>
            <h3>Pesan dengan Mudah</h3>
            <p>Nikmati kemudahan pemesanan online.</p>
          </div>
        </div>
      </section>

      {/* MENU UNGGULAN */}
      <section className="homeFeatured">
        <div className="homeSectionHeading">
          <div>
            <span className="homeSectionLabel">PILIHAN FAVORIT</span>
            <h2>Menu Unggulan Kami</h2>
            <p>
              Temukan kelezatan gudeg yang menjadi
              favorit para pecinta kuliner.
            </p>
          </div>

          <Link href="/menu" className="homeSeeAll">
            Lihat Semua Menu →
          </Link>
        </div>

        {menus.length > 0 ? (
          <div className="homeMenuGrid">
            {menus.map((menu) => (
              <article className="homeMenuCard" key={menu.id}>
                <div className="homeProductImage">
                  <MenuImage
                    src={menu.gambar}
                    alt={menu.nama}
                  />
                  <span className="homeProductTag">
                    Favorit
                  </span>
                </div>

                <div className="homeProductBody">
                  <h3>{menu.nama}</h3>
                  <p>{menu.deskripsi}</p>

                  <div className="homeProductBottom">
                    <strong>{rupiah(menu.harga)}</strong>
                    <Link href="/menu" aria-label={`Lihat ${menu.nama}`}>
                      →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="homeNoMenu">
            Menu favorit akan ditampilkan di sini.
          </div>
        )}

        <div className="homeMobileSeeAll">
          <Link href="/menu" className="homePrimaryButton">
            Jelajahi Semua Menu →
          </Link>
        </div>
      </section>

      {/* TENTANG GUDEG */}
      <section className="homeStory" id="tentang">
        <div className="homeStoryVisual">
          <div className="homeStoryImage" />
          <div className="homeStoryCaption">
            <span>WARISAN KULINER</span>
            <strong>Yogyakarta</strong>
          </div>
        </div>

        <div className="homeStoryContent">
          <span className="homeSectionLabel">
            CERITA DI BALIK RASA
          </span>

          <h2>
            Lebih Dari Sekadar
            <span> Hidangan Tradisional.</span>
          </h2>

          <p>
            Gudeg merupakan salah satu kuliner khas
            Yogyakarta yang memiliki cita rasa manis,
            gurih, dan kaya akan rempah.
          </p>

          <p>
            Kami menghadirkan kelezatan gudeg dengan
            semangat melestarikan kekayaan kuliner
            tradisional agar dapat dinikmati oleh
            semua orang.
          </p>

          <Link href="/menu" className="homeStoryButton">
            Temukan Menu Kami →
          </Link>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="homeCTA">
        <span>KELEZATAN KHAS YOGYAKARTA</span>
        <h2>
          Sudah Siap Menikmati
          <br />
          Gudeg Favoritmu?
        </h2>
        <p>
          Pilih menu favoritmu sekarang dan rasakan
          kelezatan Gudeg Jogja.
        </p>

        <Link href="/menu" className="homeCTAButton">
          Mulai Pesan Sekarang →
        </Link>

        {isAdmin && (
          <Link href="/admin" className="homeAdminLink">
            Buka Dashboard Admin
          </Link>
        )}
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
