import { NextResponse } from "next/server";
import { computeStats } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  const stats = await computeStats();
  return NextResponse.json(stats);
}
