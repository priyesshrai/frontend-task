"use client";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { Section, Wrapper } from "./utils/Section";
import { TextField } from "@mui/material";
import { ApiResponse, PaginatedResponse, Post } from "@/types";
import Image from "next/image";
import Link from "next/link";

async function checkAuth(): Promise<ApiResponse> {
  const res = await fetch("/api/auth-check", {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to check auth");
  return res.json();
}

async function fetchBlog({
  pageParam,
}: {
  pageParam: number;
}): Promise<PaginatedResponse> {
  const res = await fetch(`/api/posts?page=${pageParam}`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Failed to fetch blog posts");
  const data = await res.json();
  return data.data;
}

export default function Home() {
  const [search, setSearch] = useState<string>("");
  const [debouncedSearch, setDebouncedSearch] = useState<string>("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(handler);
  }, [search]);

  const { isLoading, data } = useQuery({
    queryKey: ["authCheck"],
    queryFn: checkAuth,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (!isLoading && !data?.success) {
      window.location.href = "/login";
    }
  }, [isLoading, data]);

  const {
    data: posts,
    isLoading: postsLoading,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["projects"],
    queryFn: fetchBlog,
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      return lastPage.hasMore ? lastPage.page + 1 : undefined;
    },
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  const handleScroll = useCallback(() => {
    if (!hasNextPage || isFetchingNextPage) return;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.offsetHeight;

    if (scrollTop + windowHeight >= documentHeight - 200) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [handleScroll]);

  if (isLoading || postsLoading) {
    return (
      <main className="relative">
        <Section>
          <Wrapper>
            <div className="relative w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
              {Array.from({ length: 20 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-full h-60 bg-gray-200 animate-pulse rounded-xl"
                />
              ))}
            </div>
          </Wrapper>
        </Section>
      </main>
    );
  }

  if (!data?.success) {
    return (
      <Section>
        <Wrapper>
          <div className="relative w-full flex items-center justify-center h-full max-h-96">
            <div>Unauthorized. Please log in.</div>
          </div>
        </Wrapper>
      </Section>
    );
  }

  const filteredPosts =
    posts?.pages?.flatMap((p: PaginatedResponse) =>
      p.data.filter((post: Post) =>
        post.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      )
    ) || [];

  return (
    <main className="relative">
      <Section>
        <Wrapper>
          <div className="relative w-full flex flex-col gap-20">
            <div className="w-full relative px-3 py-3 bg-gray-200 rounded-lg">
              <TextField
                type="text"
                label="Search blog"
                variant="standard"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full"
              />
            </div>

            <div className="relative w-full grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post: Post) => (
                  <div
                    key={post.id}
                    className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={400}
                      height={300}
                      className="w-full h-72 object-cover object-center rounded-lg"
                    />
                    <Link
                      href={`/blog/${post.id}`}
                      className="mt-4 inline-block text-lg font-semibold mb-2 text-blue-800 hover:underline"
                    >
                      {post.title}
                    </Link>
                    <p className="text-sm text-gray-600 line-clamp-3">
                      {post.body}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">No posts found</p>
              )}
            </div>

            <div className="flex gap-3 items-center flex-wrap">
              <button
                onClick={() => fetchNextPage()}
                disabled={!hasNextPage || isFetching}
              >
                {isFetchingNextPage
                  ? "Loading more..."
                  : hasNextPage
                  ? "Load More"
                  : "Nothing more to load"}
              </button>
            </div>
            <div className="h-20 flex justify-center items-center">
              {isFetchingNextPage && (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
                  <p>Loading more posts...</p>
                </div>
              )}
              {!hasNextPage && posts?.pages && posts.pages.length > 0 && (
                <p className="text-gray-500">You&apos;ve reached the end!</p>
              )}
            </div>
          </div>
        </Wrapper>
      </Section>
    </main>
  );
}
