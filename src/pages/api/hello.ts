import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";

// Runs on every request (not prerendered): an API endpoint on Cloudflare Workers.
export const prerender = false;

// GET /api/hello
export const GET: APIRoute = ({ request }) => {
  return Response.json({
    message: `Hello from ${env.APP_NAME}`,
    country: request.cf?.country ?? null,
    time: new Date().toISOString(),
  });
};
