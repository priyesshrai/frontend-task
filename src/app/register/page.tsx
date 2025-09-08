"use client";
import { FormEvent, useEffect, useState } from "react";
import { Section, Wrapper } from "../utils/Section";
import { ApiResponse, User } from "@/types";
import TextField from "@mui/material/TextField";
import { Eye, EyeClosed } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { useMutation, useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { FormSkeleton } from "@/components/Skeleton";

async function checkAuth(): Promise<ApiResponse> {
  const res = await fetch("/api/auth-check", {
    credentials: "include",
  });
  return res.json();
}

export default function Register() {
  const { isLoading, data } = useQuery({
    queryKey: ["authCheck"],
    queryFn: checkAuth,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    retry: false,
    staleTime: Infinity,
  });

  useEffect(() => {
    if (!isLoading && data?.success) {
      window.location.href = "/";
    }
  }, [isLoading, data]);

  if (isLoading) {
    return (
      <Section>
        <Wrapper>
          <FormSkeleton />
        </Wrapper>
      </Section>
    );
  }

  if (!data?.success) {
    return (
      <Section>
        <Wrapper>
          <div className="relative w-full h-screen flex items-center justify-center">
            <div className="max-w-xl w-full bg-neutral-100 p-5 rounded-xl">
              <Form />
            </div>
          </div>
        </Wrapper>
        <Toaster />
      </Section>
    );
  }

  return null;
}

type UserData = Pick<User, "email" | "password">;

async function registerUser(userData: UserData): Promise<UserData> {
  const res = await fetch("/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || "Registration failed");
  }

  return res.json();
}

function Form() {
  const [showPassword, setShowPassword] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    email: "",
    password: "",
  });

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      toast.success("Registration successful! Redirecting...");
      setTimeout(() => (window.location.href = "/login"), 1500);
    },
    onError: (error: Error) => {
      toast.error(error.message || "Something went wrong");
    },
  });

  function handleChange(event: FormEvent) {
    const target = event.target as HTMLInputElement;
    const { name, value } = target;
    setUserData((prevValue) => ({
      ...prevValue,
      [name]: value,
    }));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!userData.email || !userData.password) {
      toast.error("Invalid data");
      return;
    }
    mutation.mutate(userData);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="w-full relative flex flex-col gap-3">
        <TextField
          type="email"
          label="Email"
          variant="standard"
          name="email"
          value={userData.email}
          onChange={handleChange}
          disabled={mutation.isPending}
        />
        <div className="relative w-full flex items-center">
          <TextField
            className="flex-1"
            type={showPassword ? "text" : "password"}
            label="Password"
            variant="standard"
            name="password"
            value={userData.password}
            onChange={handleChange}
            disabled={mutation.isPending}
          />
          {showPassword ? (
            <EyeClosed
              size={24}
              className="shrink-0 cursor-pointer ml-2"
              onClick={() => setShowPassword(false)}
            />
          ) : (
            <Eye
              size={24}
              className="shrink-0 cursor-pointer ml-2"
              onClick={() => setShowPassword(true)}
            />
          )}
        </div>

        <button
          type="submit"
          disabled={mutation.isPending}
          className="w-full bg-blue-500 text-white py-2 rounded-lg mt-5 cursor-pointer hover:bg-blue-600 transition-colors duration-300 ease-in-out disabled:opacity-50"
        >
          {mutation.isPending ? "Registering..." : "Register"}
        </button>

        {mutation.isError && (
          <p className="text-red-500 text-sm mt-2">
            {(mutation.error as Error).message}
          </p>
        )}
      </div>
      <p className="mt-6 text-sm text-center text-gray-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="text-blue-600 font-medium hover:underline"
        >
          Login
        </Link>
      </p>
    </form>
  );
}
