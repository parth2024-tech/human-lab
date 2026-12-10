import { NextResponse } from "next/server";
import { verifyCitationQuery } from "@/lib/citations";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") ?? "";
  if (!query.trim()) {
    return NextResponse.json({ results: [] });
  }
  const results = await verifyCitationQuery(query);
  return NextResponse.json({ results });
}
