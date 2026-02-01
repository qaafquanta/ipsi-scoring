import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { calculateNilaiA, MOVEMENTS_PER_JURUS, TOTAL_JURUS } from "@/lib/seniConstants";

type RouteContext = {
  params: Promise<{ sessionId: string }>;
};

// GET /api/seni/[sessionId]/score?juri=1 - Get specific jury score
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { sessionId } = await context.params;
    const { searchParams } = new URL(request.url);
    const juriNumber = parseInt(searchParams.get("juri") || "0");

    if (!juriNumber) {
      return NextResponse.json(
        { error: "Juri number is required" },
        { status: 400 }
      );
    }

    const score = await prisma.seniScore.findUnique({
      where: {
        sessionId_juriNumber: {
          sessionId,
          juriNumber,
        },
      },
    });

    if (!score) {
      return NextResponse.json(
        { error: "Score not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(score);
  } catch (error) {
    console.error("Error fetching seni score:", error);
    return NextResponse.json(
      { error: "Failed to fetch seni score" },
      { status: 500 }
    );
  }
}

// PATCH /api/seni/[sessionId]/score - Update jury score
export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const { sessionId } = await context.params;
    const body = await request.json();
    const { juriNumber, wrongMovements, currentJurus, nilaiB, isCompleted } = body;

    if (!juriNumber) {
      return NextResponse.json(
        { error: "Juri number is required" },
        { status: 400 }
      );
    }

    // Build update data
    const updateData: {
      wrongMovements?: string;
      currentJurus?: number;
      nilaiA?: number;
      nilaiB?: number;
      isCompleted?: boolean;
    } = {};

    // If wrongMovements is updated, recalculate nilaiA
    if (wrongMovements !== undefined) {
      const wrongMovementsObj = typeof wrongMovements === "string" 
        ? JSON.parse(wrongMovements) 
        : wrongMovements;
      updateData.wrongMovements = JSON.stringify(wrongMovementsObj);
      updateData.nilaiA = calculateNilaiA(wrongMovementsObj);
    }

    if (currentJurus !== undefined) {
      // Validate jurus range
      if (currentJurus < 1 || currentJurus > TOTAL_JURUS + 1) {
        return NextResponse.json(
          { error: `Current jurus must be between 1 and ${TOTAL_JURUS + 1}` },
          { status: 400 }
        );
      }
      updateData.currentJurus = currentJurus;
    }

    if (nilaiB !== undefined) {
      // Validate nilaiB range
      if (nilaiB < 0 || nilaiB > 0.1) {
        return NextResponse.json(
          { error: "Nilai B must be between 0 and 0.1" },
          { status: 400 }
        );
      }
      updateData.nilaiB = nilaiB;
    }

    if (isCompleted !== undefined) {
      updateData.isCompleted = isCompleted;
    }

    const score = await prisma.seniScore.update({
      where: {
        sessionId_juriNumber: {
          sessionId,
          juriNumber,
        },
      },
      data: updateData,
    });

    return NextResponse.json(score);
  } catch (error) {
    console.error("Error updating seni score:", error);
    return NextResponse.json(
      { error: "Failed to update seni score" },
      { status: 500 }
    );
  }
}

// POST /api/seni/[sessionId]/score - Reset jury score
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const { sessionId } = await context.params;
    const body = await request.json();
    const { juriNumber } = body;

    if (!juriNumber) {
      return NextResponse.json(
        { error: "Juri number is required" },
        { status: 400 }
      );
    }

    // Reset the score to initial state
    const score = await prisma.seniScore.update({
      where: {
        sessionId_juriNumber: {
          sessionId,
          juriNumber,
        },
      },
      data: {
        currentJurus: 1,
        wrongMovements: "{}",
        nilaiA: 9.90,
        nilaiB: null,
        isCompleted: false,
      },
    });

    return NextResponse.json(score);
  } catch (error) {
    console.error("Error resetting seni score:", error);
    return NextResponse.json(
      { error: "Failed to reset seni score" },
      { status: 500 }
    );
  }
}
