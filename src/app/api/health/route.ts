import { NextResponse } from "next/server";

export function GET(): NextResponse {
  return NextResponse.json({ ok: true, time: new Date().toISOString() });
}
