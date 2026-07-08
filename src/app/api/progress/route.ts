import { NextResponse } from "next/server";
import { readProgress, writeProgress } from "@/lib/db";
import { DEFAULT_PROGRESS, MAX_HEARTS, type UserProgress } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await readProgress());
}

export async function PUT(request: Request) {
  let body: Partial<UserProgress>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const next: UserProgress = {
    instrument: body.instrument ?? null,
    xp: Math.max(0, Number(body.xp) || 0),
    streak: Math.max(0, Number(body.streak) || 0),
    hearts: Math.min(MAX_HEARTS, Math.max(0, Number(body.hearts) || 0)),
    lastActiveDate:
      typeof body.lastActiveDate === "string" ? body.lastActiveDate : null,
    completedLessons: Array.isArray(body.completedLessons)
      ? body.completedLessons.filter((id): id is string => typeof id === "string")
      : [],
  };

  await writeProgress(next);
  return NextResponse.json(next);
}

export async function DELETE() {
  await writeProgress({ ...DEFAULT_PROGRESS });
  return NextResponse.json(DEFAULT_PROGRESS);
}
