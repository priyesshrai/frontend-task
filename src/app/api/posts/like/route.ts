import { getAuthToken } from "@/lib/auth";
import { posts } from "@/lib/mockDB";
import { ApiResponse, Post } from "@/types";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(
  _: NextRequest,
  { params }: { params: { id: string } }
) {
  const token = getAuthToken();
  if (!token) {
    const response: ApiResponse = {
      success: false,
      message: "Unauthorized",
    };
    return NextResponse.json({ response }, { status: 401 });
  }

  const post = posts.find((p) => p.id === Number(params.id));
  if (!post) {
    const response: ApiResponse = {
      success: false,
      message: "Post not found",
    };
    return NextResponse.json({ response }, { status: 404 });
  }

  post.likes += 1;
  return NextResponse.json<Post>(post);
}
