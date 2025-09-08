import { generateToken, isValidEmail, setAuthCookie } from "@/lib/auth";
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

  const validUser = user.find(
    (user) => user.email === email && user.password === password
  );

  if (!validUser) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = generateToken(email);
  await setAuthCookie(token);

  return NextResponse.json({ message: "Login successful", token });
}
