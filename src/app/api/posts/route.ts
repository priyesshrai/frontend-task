import { NextResponse } from "next/server";
import { posts } from "@/lib/mockDB";
import { getAuthToken } from "@/lib/auth";
import { ApiResponse, PaginatedResponse } from "@/types";

export async function GET(req: Request) {
  const token = getAuthToken();
  if (!token) {
    const response: ApiResponse = {
      success: false,
      message: "Unauthorized",
    };
    return NextResponse.json({ response }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);

  const page = Math.max(Number(searchParams.get("page")) || 1, 1);
  const limit = Math.min(
    Math.max(Number(searchParams.get("limit")) || 10, 1),
    50
  );

  const start = (page - 1) * limit;
  const paginatedPosts = posts.slice(start, start + limit);

  const response: PaginatedResponse = {
    data: paginatedPosts,
    page,
    total: posts.length,
    pageCount: Math.ceil(posts.length / limit),
    hasMore: start + limit < posts.length,
  };

  return NextResponse.json<ApiResponse<PaginatedResponse>>({
    success: true,
    data: response,
  });
}
