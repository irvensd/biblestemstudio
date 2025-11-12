import { NextResponse } from "next/server";

const WEBHOOK_URL = process.env.WAITLIST_WEBHOOK_URL;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body ?? {};

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (WEBHOOK_URL) {
      await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          submittedAt: new Date().toISOString(),
          source: "BibleStem Studios waitlist",
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Waitlist submission failed", error);
    return NextResponse.json({ error: "Unable to process request" }, { status: 500 });
  }
}
