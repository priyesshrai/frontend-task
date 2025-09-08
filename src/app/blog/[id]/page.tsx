"use client";
import { Section, Wrapper } from "@/app/utils/Section";
import { ApiResponse, Post } from "@/types";
import { useQuery } from "@tanstack/react-query";
import { Heart } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

async function checkAuth(): Promise<ApiResponse> {
  const res = await fetch("/api/auth-check", {
    credentials: "include",
  });
  if (!res.ok) throw new Error("Auth check failed");
  return res.json();
}

async function fetchPost(id: string): Promise<Post> {
  const res = await fetch(`/api/posts/${id}`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error("Failed to fetch blog post");
  const data = await res.json();
  return data.data;
}

export default function BlogPost() {
  const params = useParams();
  const id = params?.id as string;
  const [likeCount, setLikeCount] = useState<number>(0);
  const [isLiked, setIsLiked] = useState<boolean>(false);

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

  const handleLike = () => {
    if (isLiked) {
      setLikeCount((prev) => prev - 1);
      setIsLiked(false);
      toast.success("Like removed")
    } else {
        setLikeCount((prev) => prev + 1);
        setIsLiked(true);
        toast.success("Like added")
    }
  };

  const { isLoading: postLoading, data: post } = useQuery({
    queryKey: ["getPost"],
    queryFn: () => fetchPost(id),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
    staleTime: Infinity,
  });

  if (isLoading || postLoading) {
    return (
      <Section>
        <Wrapper>
          <div className="relative w-full flex items-center justify-center h-full max-h-96">
            <div className="animate-spin rounded-full h-20 w-20 border-b-2 border-blue-500"></div>
          </div>
        </Wrapper>
      </Section>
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

  return (
    <Section>
      <Wrapper>
        <div className="relative w-full max-w-lg mx-auto">
          {post ? (
            <>
              <Image
                src={post.image}
                alt={post.title}
                width={500}
                height={400}
                className="w-full h-auto rounded-2xl "
              />
              <div className="w-full flex items-center justify-between">
                <h1 className="mt-5 text-2xl text-blue-500 font-semibold">
                  {post.title}
                </h1>
                <button
                  className="cursor-pointer flex items-center gap-2"
                  onClick={handleLike}
                >
                  {isLiked ? (
                    <Image
                      src={"/heart.svg"}
                      alt="Liked"
                      width={28}
                      height={28}
                    />
                  ) : (
                    <Heart size={28} />
                  )}
                  <span>{likeCount}</span>
                </button>
              </div>
              <p className="mt-1">{post.body}</p>
            </>
          ) : (
            <p>Post not found</p>
          )}
        </div>
      </Wrapper>
      <Toaster />
    </Section>
  );
}
