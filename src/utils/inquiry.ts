// The dealer inquiry form: one definition shared by the form block
// (src/components/blocks/Inquiry.astro) and the endpoint (src/pages/api/inquiry.ts).
// Fields are provisional until the owner says what he needs to quote
// (PROJECT.md › Inquiry form, OWNER-QUESTIONS.txt #11).

export const TIMELINE_OPTIONS = [
	{ value: "asap", label: "בהקדם האפשרי" },
	{ value: "month", label: "תוך חודש" },
	{ value: "quarter", label: "תוך שלושה חודשים" },
	{ value: "exploring", label: "רק בודקים אפשרויות" },
] as const;

export const LIMITS = {
	dealer_name: 120,
	contact_name: 120,
	phone: 40,
	email: 254,
	vehicles: 500,
	budget: 120,
	message: 3000,
} as const;

/** Israeli or international number: 9 to 15 digits once spaces, dashes and a leading + are removed. */
export const PHONE_PATTERN = "^\\+?[0-9\\s\\-]{9,20}$";
const PHONE_DIGITS = /^\d{9,15}$/;
const EMAIL_PATTERN = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export type Inquiry = {
	dealerName: string;
	contactName: string;
	phone: string;
	email: string;
	vehicles: string;
	quantity: number | null;
	budget: string;
	timeline: string;
	message: string;
};

/** Read and validate a submitted form. Returns null when anything is missing or out of range. */
export function parseInquiry(form: FormData): Inquiry | null {
	const field = (name: string) => String(form.get(name) ?? "").trim();
	const tooLong = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some(
		(name) => field(name).length > LIMITS[name],
	);
	if (tooLong || field("company_website")) return null;

	const quantityText = field("quantity");
	const quantity = quantityText ? Number(quantityText) : null;
	const timeline = field("timeline");
	const inquiry: Inquiry = {
		dealerName: field("dealer_name"),
		contactName: field("contact_name"),
		phone: field("phone"),
		email: field("email"),
		vehicles: field("vehicles"),
		quantity,
		budget: field("budget"),
		timeline,
		message: field("message"),
	};

	if (!inquiry.dealerName || !inquiry.contactName || !inquiry.vehicles) return null;
	if (!PHONE_DIGITS.test(inquiry.phone.replace(/[\s\-+]/g, ""))) return null;
	if (inquiry.email && !EMAIL_PATTERN.test(inquiry.email)) return null;
	if (quantity !== null && !(Number.isInteger(quantity) && quantity >= 1 && quantity <= 999)) return null;
	if (timeline && !TIMELINE_OPTIONS.some((option) => option.value === timeline)) return null;
	return inquiry;
}
