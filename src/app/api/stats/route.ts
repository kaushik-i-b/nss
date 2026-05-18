import { NextResponse } from "next/server";
import { computeStats, setProgrammesCount } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  const stats = await computeStats();
  return NextResponse.json(stats);
}

/** Update manual programme count (other stats are derived from volunteers). */
export async function PATCH(request: Request) {
  let body: { programmes?: number };
  try {
    body = (await request.json()) as { programmes?: number };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const programmes = Number(body.programmes);
  if (!Number.isFinite(programmes) || programmes < 0) {
    return NextResponse.json(
      { error: "programmes must be a non-negative number" },
      { status: 400 }
    );
  }

  await setProgrammesCount(programmes);
  const stats = await computeStats();
  return NextResponse.json(stats);
}
