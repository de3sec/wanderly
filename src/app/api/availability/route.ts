import { NextResponse } from "next/server";

export const runtime = "edge";

export async function GET(req: Request) {
	const { searchParams } = new URL(req.url);
	const id = searchParams.get("id") || "1";
	const month = searchParams.get("month") || "2025-08";
	const payload = {
		id,
		month,
		days: [
			{ date: `${month}-01`, available: true, price: { amount: 45, currency: "$" } },
			{ date: `${month}-02`, available: false },
			{ date: `${month}-03`, available: true, price: { amount: 50, currency: "$" } },
		],
	};
	return NextResponse.json(payload, { headers: { "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600" } });
} 