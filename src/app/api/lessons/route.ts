import { createLesson, listLessons } from "@/lib/lessons";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const includeDraft = url.searchParams.get("includeDraft") === "1";

  const lessons = listLessons({ includeDraft });
  return Response.json({ lessons }, {
    headers: {
      "Cache-Control": "no-store, max-age=0"
    }
  });
}

export async function POST(request: Request) {
  let body: {
    title?: string;
    description?: string;
    slug?: string;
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
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!body.title || body.title.trim().length === 0) {
    return Response.json({ error: "title is required" }, { status: 400 });
  }

  try {
    const lesson = createLesson({
      title: body.title,
      description: body.description,
      slug: body.slug,
      video: body.video
    });
    return Response.json({ lesson }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to create lesson";
    return Response.json({ error: message }, { status: 400 });
  }
}
