import { getProblemById } from "@/lib/catalog/service";

export async function GET(
  _request: Request,
  context: {
    params: Promise<{ id: string }>;
  }
) {
  const { id } = await context.params;
  const decodedId = decodeURIComponent(id);
  const problem = await getProblemById(decodedId);

  if (!problem) {
    return Response.json(
      {
        error: "Problem not found"
      },
      {
        status: 404,
        headers: {
          "Cache-Control": "no-store, max-age=0"
        }
      }
    );
  }

  return Response.json(problem, {
    headers: {
      "Cache-Control": "no-store, max-age=0"
    }
  });
}
