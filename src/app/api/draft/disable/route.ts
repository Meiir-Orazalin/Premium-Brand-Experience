import { draftMode } from "next/headers";
export async function POST(request: Request) {
  const origin = new URL(request.url).origin;
  if (request.headers.get("origin") !== origin)
    return new Response(null, { status: 403 });
  (await draftMode()).disable();
  return Response.redirect(new URL("/ru", origin), 303);
}
