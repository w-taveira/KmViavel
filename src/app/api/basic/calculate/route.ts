import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log(request);

    return NextResponse.json({ body });
  } catch (error) {
    console.error(error);
  }
}
