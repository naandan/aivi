import { NextResponse } from "next/server";
import { getAISuggestions } from "@/lib/openrouter";

export async function POST(req: Request) {
  const { prompt } = await req.json();
  const suggestions = await getAISuggestions(prompt);
  return NextResponse.json({ suggestions });
}
