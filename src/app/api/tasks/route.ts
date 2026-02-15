import { NextResponse } from "next/server";
import { db } from "@/app/api/_db";

export async function GET() {
  return NextResponse.json(db.list(), { status: 200 });
}

export async function POST(request: Request) {
  const body = (await request.json()) as { title?: string; description?: string };

  if (!body.title?.trim() || !body.description?.trim()) {
    return NextResponse.json({ message: "Datos inválidos" }, { status: 400 });
  }

  const created = db.create({ title: body.title, description: body.description });
  return NextResponse.json(created, { status: 201 });
}
