import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/db";

type Params = {
  params: {
    id: string;
  };
};

export async function GET(_request: NextRequest, { params }: Params) {
  try {
    const todo = await prisma.todo.findUnique({
      where: {
        id: params.id,
      },
    });

    if (!todo) {
      return NextResponse.json(
        {
          success: false,
          error: "Todo not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: todo,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch todo",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest, { params }: Params) {
  try {
    const body = (await request.json()) as { title?: string; completed?: boolean };

    const updatedTodo = await prisma.todo.update({
      where: {
        id: params.id,
      },
      data: {
        ...(typeof body.title === "string" ? { title: body.title } : {}),
        ...(typeof body.completed === "boolean" ? { completed: body.completed } : {}),
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: updatedTodo,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update todo",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: NextRequest, { params }: Params) {
  try {
    await prisma.todo.delete({
      where: {
        id: params.id,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Todo deleted",
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete todo",
      },
      { status: 500 }
    );
  }
}
