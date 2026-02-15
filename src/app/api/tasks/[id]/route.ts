import { NextResponse } from "next/server";
import { db } from "@/app/api/_db";
import { isTaskStatus } from "@/domain/value-objects/TaskStatus";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Ctx) {
  const { id } = await params;
  const body = (await request.json()) as { status?: string };

  if (!body.status || !isTaskStatus(body.status)) {
    return NextResponse.json({ message: "Estado inválido" }, { status: 400 });
  }

  const updated = db.updateStatus(id, body.status);
  if (!updated) {
    return NextResponse.json({ message: "Tarea no encontrada" }, { status: 404 });
  }

  return NextResponse.json(updated, { status: 200 });
}

export async function DELETE(_request: Request, { params }: Ctx) {
  const { id } = await params;

  const ok = db.remove(id);
  if (!ok) {
    return NextResponse.json({ message: "Tarea no encontrada" }, { status: 404 });
  }

  return new NextResponse(null, { status: 204 });
}
