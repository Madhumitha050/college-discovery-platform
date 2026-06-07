import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { collegeId } = await req.json();

  try {
    const saved = await prisma.savedCollege.create({
      data: {
        userId: "test-user",
        collegeId,
      },
    });

    return NextResponse.json(saved);
  } catch {
    return NextResponse.json(
      { error: "College already saved!" },
      { status: 400 }
    );
  }
}