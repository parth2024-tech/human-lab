import { NextResponse } from "next/server";
import { saveLesson } from "@/lib/repository";
import type { Lesson } from "@/types/psychology";

export async function POST(req: Request) {
  try {
    const lesson = (await req.json()) as Lesson;
    if (!lesson || !lesson.slug || !lesson.title) {
      return NextResponse.json(
        { error: "Invalid lesson draft" },
        { status: 400 }
      );
    }

    const published: Lesson = {
      ...lesson,
      status: "published",
    };

    const saved = await saveLesson(published);
    return NextResponse.json({ lesson: saved });
  } catch {
    return NextResponse.json(
      { error: "Failed to publish lesson" },
      { status: 500 }
    );
  }
}
