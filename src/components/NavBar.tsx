"use client";
import { useLenisControl } from "@/app/utils/SmoothScroll";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";

interface MenuItem {
  key: string;
  name: string;
  path: string;
}

export default function NavBar() {
  const currentPath = usePathname();
  const menuItems: MenuItem[] = [
    {
      key: "home",
      name: "Home",
      path: "/",
    },
    {
      key: "register",
      name: "Register",
      path: "/register",
    },
    {
      key: "login",
      name: "Login",
      path: "/login",
    },
  ];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { stopScroll, startScroll } = useLenisControl();

  useEffect(() => {
    if (isMenuOpen) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [isMenuOpen, stopScroll, startScroll]);

  return (
    <header>
      <nav className="relative w-full max-w-7xl mx-auto px-5 py-3 flex items-center justify-between">
        <div className="relative shrink-0 w-max">
          <Link href={"/"} className="font-bold text-3xl text-blue-500">
            BLOG
          </Link>
        </div>

        <div className="lg:flex hidden relative w-max items-center gap-4">
          {menuItems.map((items) => (
            <Link
              href={items.path}
              key={items.key}
              className={`relative text-base font-medium transition-all duration-300 ease-linear after:content-[""] after:absolute after:bottom-0 after:h-[1px] after:bg-blue-500 ${
                currentPath === items.path
                  ? "text-blue-500 after:left-0 after:w-full"
                  : "after:w-0 after:right-0 after:left-auto text-zinc-600 hover:text-zinc-950"
              }`}
            >
              {items.name}
            </Link>
          ))}
        </div>

        <button
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="lg:hidden w-12 h-12 flex items-center justify-center cursor-pointer rounded-full"
        >
          <Menu className="text-blue-500 w-7 h-7" />
        </button>
      </nav>

      <div
        className={`lg:hidden fixed z-40 inset-y-0 bg-neutral-200 max-w-[350px] w-full transition-transform duration-300 ease-linear p-5 overflow-hidden ${
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="w-full h-full relative">
          <div className="relative w-full flex justify-between">
            <Link href={"/"} className="font-bold text-3xl text-blue-500">
              BLOG
            </Link>
            <button
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center border-none cursor-pointer text-blue-500"
              onClick={() => {
                setIsMenuOpen(false);
              }}
            >
              <X />
            </button>
          </div>

          <div className="w-full relative mt-10 flex flex-col gap-2">
            {menuItems.map((items) => (
              <Link
                href={items.path}
                key={items.key}
                className={`w-max relative text-xl transition-all font-medium duration-300 ease-linear px-4 py-1.5 rounded-full ${
                  currentPath === items.path
                    ? " text-blue-500"
                    : "text-zinc-600"
                } `}
                onClick={() => {
                  setIsMenuOpen(false);
                }}
              >
                {items.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
