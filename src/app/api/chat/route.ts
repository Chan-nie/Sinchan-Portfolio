import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ reply: "AI Chat endpoint ready" });
}
