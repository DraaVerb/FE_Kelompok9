
import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
  try {
    const ulasan = db
      .prepare(
        "SELECT id, nama, komentar, rating, created_at FROM ulasan ORDER BY id DESC"
      )
      .all();

    return NextResponse.json(ulasan);
  } catch (error) {
    console.error("Gagal mengambil ulasan:", error);
    return NextResponse.json(
      { message: "Gagal mengambil ulasan" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { nama, komentar, rating } = body;

    if (
      typeof nama !== "string" ||
      typeof komentar !== "string" ||
      !nama.trim() ||
      !komentar.trim() ||
      !Number.isInteger(Number(rating)) ||
      Number(rating) < 1 ||
      Number(rating) > 5
    ) {
      return NextResponse.json(
        { message: "Data ulasan tidak valid" },
        { status: 400 }
      );
    }

    const result = db
      .prepare(
        "INSERT INTO ulasan (nama, komentar, rating) VALUES (?, ?, ?)"
      )
      .run(nama.trim(), komentar.trim(), Number(rating));

    const ulasanBaru = db
      .prepare(
        "SELECT id, nama, komentar, rating, created_at FROM ulasan WHERE id = ?"
      )
      .get(result.lastInsertRowid);

    return NextResponse.json(ulasanBaru, { status: 201 });
  } catch (error) {
    console.error("Gagal menyimpan ulasan:", error);
    return NextResponse.json(
      { message: "Gagal menyimpan ulasan" },
      { status: 500 }
    );
  }
}
    