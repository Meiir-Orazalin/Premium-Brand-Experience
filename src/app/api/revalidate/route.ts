import { parseBody } from "next-sanity/webhook";
import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return new Response("Webhook unavailable", { status: 503 });
  try {
    const { isValidSignature, body } = await parseBody<{ _type: string }>(
      request,
      secret,
    );
    if (!isValidSignature) return new Response(null, { status: 401 });
    if (typeof body?._type !== "string")
      return new Response(null, { status: 400 });
    revalidateTag("content", { expire: 0 });
    return Response.json({ revalidated: true });
  } catch {
    return new Response("Invalid webhook", { status: 400 });
  }
}
