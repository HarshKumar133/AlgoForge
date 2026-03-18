import { getLessonById, updateLessonMetadata, validateLessonForPublish } from "@/lib/lessons";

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

  return Response.json({ lesson }, {
    headers: {
      "Cache-Control": "no-store, max-age=0"
    }
  });
}

export async function PUT(
  request: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  const { id } = await context.params;

  let body: {
    title?: string;
    description?: string;
    slug?: string;
    status?: "draft" | "published";
    video?: {
      provider?: "mux" | "cloudflare" | "url";
      assetId?: string;
      playbackUrl?: string;
      posterUrl?: string;
      durationSec?: number;
    };
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const lesson = updateLessonMetadata(id, body);
  if (!lesson) {
    return Response.json({ error: "Lesson not found" }, { status: 404 });
  }

  if (lesson.status === "published") {
    const issues = validateLessonForPublish(lesson);
    if (issues.length > 0) {
      return Response.json({ error: "Lesson cannot be published", issues }, { status: 400 });
    }
  }

  return Response.json({ lesson });
}
