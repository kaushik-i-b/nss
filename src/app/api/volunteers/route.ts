import { NextResponse } from "next/server";
import {
  appendVolunteer,
  computeStats,
  readVolunteers,
  type Volunteer,
} from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function GET() {
  const [volunteers, stats] = await Promise.all([readVolunteers(), computeStats()]);
  return NextResponse.json({
    count: volunteers.length,
    stats,
  });
}

export async function POST(request: Request) {
  let payload: Partial<Volunteer>;
  try {
    payload = (await request.json()) as Partial<Volunteer>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const state = (payload.state ?? "").trim();
  const district = (payload.district ?? "").trim();
  const ageNumber = Number(payload.age);
  const role = (payload.role ?? "Volunteer").trim();
  const message = (payload.message ?? "").trim();

  if (!name || !email || !state || !district) {
    return NextResponse.json(
      { error: "Name, email, state and district are required." },
      { status: 400 }
    );
  }

  const volunteer: Volunteer = {
    id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    name,
    email,
    state,
    district,
    age: Number.isFinite(ageNumber) ? ageNumber : 0,
    role,
    message,
    createdAt: new Date().toISOString(),
  };

  await appendVolunteer(volunteer);
  const stats = await computeStats();

  return NextResponse.json({ ok: true, volunteer, stats }, { status: 201 });
}
