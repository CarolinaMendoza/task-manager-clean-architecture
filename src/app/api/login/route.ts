import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string; password?: string };

  const isValid = body.email === "test@test.com" && body.password === "123456";

  if (!isValid) {
    return NextResponse.json({ message: "Credenciales inválidas" }, { status: 401 });
  }

  return NextResponse.json({ token: "fake-jwt-token-123" }, { status: 200 });
}
