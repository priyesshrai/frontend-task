import { isValidEmail } from "@/lib/auth";
import { user } from "@/lib/mockDB";
import { ApiResponse } from "@/types";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req: NextRequest) {
  const { email, password } = await req.json();
  if (!email || !password) {
    const response: ApiResponse = {
      success: false,
      message: "Email and Password is required",
    };
    return NextResponse.json<ApiResponse>(response, { status: 400 });
  }

  const validEmail = isValidEmail(email);

  if (!validEmail) {
    const response: ApiResponse = {
      success: false,
      message: "Invalid email formate, please use a valid email.",
    };
    return NextResponse.json<ApiResponse>(response, { status: 400 });
  }

  const existingUser = user.find(
    (user) => user.email.toLowerCase() === email.toLowerCase()
  );

  if (existingUser) {
    const response: ApiResponse = {
      success: false,
      message: "User already exists",
    };
    return NextResponse.json<ApiResponse>(response, { status: 400 });
  }

  const newUser = { id: user.length + 1, email, password };
  user.push(newUser);

  return NextResponse.json<ApiResponse>(
    { success: true, message: "User registered successfully" },
    { status: 201 }
  );
}
