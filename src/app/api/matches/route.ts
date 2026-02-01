import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

// GET /api/matches - List all ongoing matches
export async function GET() {
  try {
    const matches = await prisma.match.findMany({
      where: {
        status: "ongoing",
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(matches);
  } catch (error) {
    console.error("Error fetching matches:", error);
    return NextResponse.json(
      { error: "Failed to fetch matches" },
      { status: 500 }
    );
  }
}

// POST /api/matches - Create new match
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { redCornerName, blueCornerName } = body;

    if (!redCornerName || !blueCornerName) {
      return NextResponse.json(
        { error: "Both corner names are required" },
        { status: 400 }
      );
    }

    const match = await prisma.match.create({
      data: {
        redCornerName,
        blueCornerName,
      },
    });

    return NextResponse.json(match, { status: 201 });
  } catch (error) {
    console.error("Error creating match:", error);
    return NextResponse.json(
      { error: "Failed to create match" },
      { status: 500 }
    );
  }
}
