// app/api/submit/route.ts
import { NextResponse } from "next/server";

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxsvefB_-ewe1Q8z6WHW_1YnDRwGW20Q4kF0L9T7Td0gVESZVW5WrTvhlmZHR7kGSMr/exec";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const response = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const result = await response.json();
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to submit" },
      { status: 500 }
    );
  }
}