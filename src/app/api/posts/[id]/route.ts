import { NextRequest, NextResponse } from "next/server";
import { posts } from "@/lib/mockDB";
import { getAuthToken } from "@/lib/auth";
import { ApiResponse, Post } from "@/types";

export async function GET(
  _: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const token = getAuthToken();
  if (!token) {
    const response: ApiResponse = {
      success: false,
      message: "Unauthorized",
    };
    return NextResponse.json({ response }, { status: 401 });
  }
  console.log(id);

  const post = posts.find((p) => p.id === Number(id));
  if (!post) {
    const response: ApiResponse = {
      success: false,
      message: "Post not found",
    };
    return NextResponse.json({ response }, { status: 404 });
  }

  return NextResponse.json<ApiResponse<Post>>({
    success: true,
    data: post,
  });
}
