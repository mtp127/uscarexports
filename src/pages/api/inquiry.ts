import type { APIRoute } from "astro";
import { parseInquiry } from "../../utils/inquiry";

// Milestone 1: the form UI only. Submissions are validated but not stored or
// sent anywhere yet. Local dev shows the "sent" state so the UI can be checked;
// any deployed build answers "not active yet", so a visitor is never told an
// inquiry went through when it didn't. Milestone 2 replaces this with the D1
// insert and email notification (PROJECT.md › Inquiry form).
export const POST: APIRoute = async ({ request, redirect }) => {
	const back = (query: string) => redirect(`/?${query}#inquiry`, 303);
	try {
		const requestOrigin = new URL(request.url).origin;
		const submittedOrigin = request.headers.get("origin");
		if (submittedOrigin && submittedOrigin !== requestOrigin) return back("error=invalid");

		const inquiry = parseInquiry(await request.formData());
		if (!inquiry) return back("error=invalid");

		return import.meta.env.DEV ? back("sent=1") : back("error=unavailable");
	} catch {
		return back("error=server");
	}
};
