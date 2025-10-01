import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Todo } from "@/models/Todo";

type Ctx = { params: { id: string } };

export async function PATCH(req: Request, { params }: Ctx) {
  const { id } = params;
  const body = await req.json();
  const update: any = {};
  if (typeof body.title === "string") update.title = body.title.trim();
  if (typeof body.isDone === "boolean") update.isDone = body.isDone;

  await connectDB();
  const updated = await Todo.findByIdAndUpdate(id, update, { new: true });
  if (!updated) return NextResponse.json({ error: "Todo not found" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_: Request, { params }: Ctx) {
  const { id } = params;
  await connectDB();
  await Todo.findByIdAndDelete(id);
  return NextResponse.json({ ok: true });
}
