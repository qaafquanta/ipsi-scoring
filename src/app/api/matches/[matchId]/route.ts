import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ matchId: string }>;
};

// GET /api/matches/[matchId] - Get single match
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { matchId } = await context.params;

    const match = await prisma.match.findUnique({
      where: { id: matchId },
    });

    if (!match) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 });
    }

    return NextResponse.json(match);
  } catch (error) {
    console.error("Error fetching match:", error);
    return NextResponse.json(
      { error: "Failed to fetch match" },
      { status: 500 }
    );
  }
}

// PATCH /api/matches/[matchId] - Update match (scores, violations, status)
export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const { matchId } = await context.params;
    const body = await request.json();

    // Validate the match exists
    const existingMatch = await prisma.match.findUnique({
      where: { id: matchId },
    });

    if (!existingMatch) {
      return NextResponse.json({ error: "Match not found" }, { status: 404 });
    }

    // Handle violation hierarchy auto-upgrade
    const updateData = { ...body };

    // Red corner violation upgrades
    if (updateData.redBinaan !== undefined) {
      if (updateData.redBinaan >= 3) {
        updateData.redBinaan = 0;
        updateData.redTeguran = (existingMatch.redTeguran || 0) + 1;
      }
    }
    if (updateData.redTeguran !== undefined) {
      if (updateData.redTeguran >= 3) {
        updateData.redTeguran = 0;
        updateData.redPeringatan = (existingMatch.redPeringatan || 0) + 1;
      }
    }

    // Blue corner violation upgrades
    if (updateData.blueBinaan !== undefined) {
      if (updateData.blueBinaan >= 3) {
        updateData.blueBinaan = 0;
        updateData.blueTeguran = (existingMatch.blueTeguran || 0) + 1;
      }
    }
    if (updateData.blueTeguran !== undefined) {
      if (updateData.blueTeguran >= 3) {
        updateData.blueTeguran = 0;
        updateData.bluePeringatan = (existingMatch.bluePeringatan || 0) + 1;
      }
    }

    const match = await prisma.match.update({
      where: { id: matchId },
      data: updateData,
    });

    return NextResponse.json(match);
  } catch (error) {
    console.error("Error updating match:", error);
    return NextResponse.json(
      { error: "Failed to update match" },
      { status: 500 }
    );
  }
}

// DELETE /api/matches/[matchId] - Delete match
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { matchId } = await context.params;

    await prisma.match.delete({
      where: { id: matchId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting match:", error);
    return NextResponse.json(
      { error: "Failed to delete match" },
      { status: 500 }
    );
  }
}
