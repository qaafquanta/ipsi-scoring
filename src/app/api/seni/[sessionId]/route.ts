import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type RouteContext = {
  params: Promise<{ sessionId: string }>;
};

// GET /api/seni/[sessionId] - Get single seni session with all scores
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { sessionId } = await context.params;

    const session = await prisma.seniSession.findUnique({
      where: { id: sessionId },
      include: {
        scores: {
          orderBy: {
            juriNumber: "asc",
          },
        },
      },
    });

    if (!session) {
      return NextResponse.json(
        { error: "Seni session not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(session);
  } catch (error) {
    console.error("Error fetching seni session:", error);
    return NextResponse.json(
      { error: "Failed to fetch seni session" },
      { status: 500 }
    );
  }
}

// PATCH /api/seni/[sessionId] - Update seni session (status)
export async function PATCH(request: NextRequest, context: RouteContext) {
  try {
    const { sessionId } = await context.params;
    const body = await request.json();

    const existingSession = await prisma.seniSession.findUnique({
      where: { id: sessionId },
    });

    if (!existingSession) {
      return NextResponse.json(
        { error: "Seni session not found" },
        { status: 404 }
      );
    }

    const session = await prisma.seniSession.update({
      where: { id: sessionId },
      data: body,
      include: {
        scores: true,
      },
    });

    return NextResponse.json(session);
  } catch (error) {
    console.error("Error updating seni session:", error);
    return NextResponse.json(
      { error: "Failed to update seni session" },
      { status: 500 }
    );
  }
}

// DELETE /api/seni/[sessionId] - Delete seni session
export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { sessionId } = await context.params;

    await prisma.seniSession.delete({
      where: { id: sessionId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting seni session:", error);
    return NextResponse.json(
      { error: "Failed to delete seni session" },
      { status: 500 }
    );
  }
}
