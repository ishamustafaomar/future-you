import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { SimulationRequest } from "@/lib/types";
import { buildSystemPrompt, buildUserPrompt } from "@/lib/prompts";

export async function POST(req: NextRequest) {
  try {
    const body: SimulationRequest = await req.json();
    const { decision, category, apiKey } = body;

    if (!decision || decision.trim().length === 0) {
      return NextResponse.json(
        { error: "Decision text is required" },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API key is required" },
        { status: 401 }
      );
    }

    if (decision.length > 500) {
      return NextResponse.json(
        { error: "Decision must be under 500 characters" },
        { status: 400 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        { role: "system", content: buildSystemPrompt() },
        { role: "user", content: buildUserPrompt(decision, category) },
      ],
      temperature: 0.7,
      max_tokens: 3000,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error("Empty response from OpenAI");
    }

    const simulation = JSON.parse(content);
    return NextResponse.json(simulation);
  } catch (error: unknown) {
    const apiError = error as { status?: number; message?: string };

    if (apiError?.status === 401) {
      return NextResponse.json(
        { error: "Invalid API key. Please check your OpenAI API key in Settings." },
        { status: 401 }
      );
    }

    if (apiError?.status === 429) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again in a moment." },
        { status: 429 }
      );
    }

    console.error("Simulation error:", error);
    return NextResponse.json(
      { error: "Failed to generate simulation. Please try again." },
      { status: 500 }
    );
  }
}
