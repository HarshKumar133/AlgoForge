import { getLessonById, updateLessonCheckpoints, validateLessonForPublish, type LessonCheckpoint } from "@/lib/lessons";

export async function GET(
  _request: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  const { id } = await context.params;
  const lesson = getLessonById(id);

  if (!lesson) {
    return Response.json({ error: "Lesson not found" }, { status: 404 });
  }

  return Response.json(
    {
      lessonId: lesson.id,
      status: lesson.status,
      checkpoints: lesson.checkpoints
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0"
      }
    }
  );
}

export async function PUT(
  request: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  const { id } = await context.params;

  let body: {
    checkpoints?: LessonCheckpoint[];
    status?: "draft" | "published";
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!Array.isArray(body.checkpoints)) {
    return Response.json({ error: "checkpoints array is required" }, { status: 400 });
  }

  try {
    const lesson = updateLessonCheckpoints(id, body.checkpoints, body.status);
    if (!lesson) {
      return Response.json({ error: "Lesson not found" }, { status: 404 });
    }

    if (lesson.status === "published") {
      const issues = validateLessonForPublish(lesson);
      if (issues.length > 0) {
        return Response.json(
          {
            error: "Lesson cannot be published",
            issues
          },
          { status: 400 }
        );
      }
    }

    return Response.json({
      lessonId: lesson.id,
      status: lesson.status,
      checkpoints: lesson.checkpoints
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update checkpoints";
    return Response.json({ error: message }, { status: 400 });
  }
}
