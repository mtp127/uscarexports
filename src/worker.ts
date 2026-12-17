import { EmDashWorker } from "@emdash-cms/cloudflare/worker";

export { EmDashRoom, EmDashRoomSite, PluginBridge } from "@emdash-cms/cloudflare/worker";

// EmDash's middleware adds a Server-Timing header (render time, query counts,
// DB timings). Dev keeps it for debugging; everywhere else it is removed.
function withoutServerTiming(response: Response): Response {
	if (import.meta.env.DEV || !response.headers.has("Server-Timing")) return response;
	const stripped = new Response(response.body, response);
	stripped.headers.delete("Server-Timing");
	return stripped;
}

// Pages without Cache-Control get cached heuristically by browsers, which then
// keep HTML linking to an older deploy's CSS and the layout "jumps" between
// pages. no-cache makes browsers revalidate each visit; the edge still follows
// Cloudflare-CDN-Cache-Control. (Day-one fix, site-launch skill.)
function withBrowserRevalidation(response: Response): Response {
	if (
		response.headers.has("Cache-Control") ||
		!response.headers.get("Content-Type")?.startsWith("text/html")
	) {
		return response;
	}
	const revalidated = new Response(response.body, response);
	revalidated.headers.set("Cache-Control", "no-cache");
	return revalidated;
}

// Subclass, not a wrapper object, so the scheduled handler and Workers Cache
// purges (emdashInvalidateCache) keep working.
export default class SiteWorker extends EmDashWorker {
	override async fetch(request: Request): Promise<Response> {
		return withBrowserRevalidation(withoutServerTiming(await super.fetch(request)));
	}
}
