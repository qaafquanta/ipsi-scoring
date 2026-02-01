import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ matchId: string }>;
};

// PATCH /api/matches/[matchId]/verify-fall - Accept or reject fall verification
export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const { matchId } = await context.params;
    const body = await request.json();
    const { accepted } = body;

    if (typeof accepted !== "boolean") {
      return NextResponse.json(
        { error: "accepted field must be a boolean" },
        { status: 400 }
      );
    }

    const existingMatch = await prisma.match.findUnique({
      where: { id: matchId },
    });

    if (!existingMatch) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 });
    }

    if (!existingMatch.fallPendingVerification) {
      return NextResponse.json(
        { error: "No fall pending verification" },
        { status: 400 }
      );
    }

    let updateData: Record<string, unknown> = {
      fallPendingVerification: false,
      fallCorner: null,
    };

    // If accepted, record the fall as a jatuhan (which effectively ends the round/match)
    // For now, we'll just clear the fall verification status
    // Additional scoring logic for jatuhan can be added here if needed

    const match = await prisma.match.update({
      where: { id: matchId },
      data: updateData,
    });

    return NextResponse.json({
      ...match,
      fallAccepted: accepted,
    });
  } catch (error) {
    console.error("Error verifying fall:", error);
    return NextResponse.json(
      { error: "Failed to verify fall" },
      { status: 500 }
    );
  }
}
