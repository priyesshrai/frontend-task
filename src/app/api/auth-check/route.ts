import { NextResponse } from "next/server";
import { getAuthToken } from "@/lib/auth";
import { ApiResponse } from "@/types";

export async function GET() {
  const token = await getAuthToken();

  if (!token) {
    const response: ApiResponse = {
      success: false,
      message: "Token not found, login first",
    };
    return NextResponse.json({ response }, { status: 401 });
  }

  return NextResponse.json<ApiResponse>({
    success: true,
    message: "Verified user",
  });
}
