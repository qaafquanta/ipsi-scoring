import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/seni - List all ongoing seni sessions
export async function GET() {
  try {
    const sessions = await prisma.seniSession.findMany({
      where: {
        status: "ongoing",
      },
      include: {
        scores: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(sessions);
  } catch (error) {
    console.error("Error fetching seni sessions:", error);
    return NextResponse.json(
      { error: "Failed to fetch seni sessions" },
      { status: 500 }
    );
  }
}

// POST /api/seni - Create new seni session with jury scores
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { participantName, juryCount } = body;

    if (!participantName || !juryCount) {
      return NextResponse.json(
        { error: "Participant name and jury count are required" },
        { status: 400 }
      );
    }

    if (juryCount < 1 || juryCount > 20) {
      return NextResponse.json(
        { error: "Jury count must be between 1 and 20" },
        { status: 400 }
      );
    }

    // Create session with initial scores for each jury
    const session = await prisma.seniSession.create({
      data: {
        participantName,
        juryCount,
        scores: {
          create: Array.from({ length: juryCount }, (_, i) => ({
            juriNumber: i + 1,
            currentJurus: 1,
            wrongMovements: "{}",
            nilaiA: 9.90,
            isCompleted: false,
          })),
        },
      },
      include: {
        scores: true,
      },
    });

    return NextResponse.json(session, { status: 201 });
  } catch (error) {
    console.error("Error creating seni session:", error);
    return NextResponse.json(
      { error: "Failed to create seni session" },
      { status: 500 }
    );
  }
}
