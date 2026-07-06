"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="md:mx-auto md:pl-7 xl:max-w-[80rem] xl:pl-1">
      <div className="pt-3 px-6">
        {/* desktop */}
        <div className="hidden md:flex items-center">
          <span>
            <Link href="/" style={{ textDecoration: "none" }}>
              <div className="text-center text-3xl hover:opacity-80 transition-all">
                提要
              </div>
            </Link>
          </span>
          <div className="inline ml-3">
            <a
              className="no-underline hover:opacity-80 transition-all whitespace-nowrap"
              href="https://hannahlovegood.github.io/tiyao/"
            >
              今日刊
            </a>
          </div>
          <div className="inline ml-3">
            <a
              className="no-underline hover:opacity-80 transition-all whitespace-nowrap"
              href="https://hannahlovegood.github.io/tiyao/feed.xml"
            >
              RSS
            </a>
          </div>
          <div className="inline ml-3">
            <a
              className="no-underline hover:opacity-80 transition-all whitespace-nowrap"
              href="https://github.com/hannahlovegood/tiyao"
            >
              GitHub
            </a>
          </div>
        </div>
        {/* mobile */}
        <div className="flex md:hidden w-full justify-between">
          <Link href="/" style={{ textDecoration: "none" }}>
            <div className="text-center text-3xl">提要</div>
          </Link>
          <span className="z-50 sticky -mt-2.5 -mr-2.5">
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="relative flex h-12 w-12 items-center justify-center"
            >
              <span
                className="absolute block h-0.5 w-6 bg-white transition-all duration-300"
                style={{
                  transform: menuOpen
                    ? "rotate(45deg)"
                    : "translateY(-7px) rotate(0deg)",
                }}
              />
              <span
                className="absolute block h-0.5 w-6 bg-white transition-all duration-300"
                style={{ opacity: menuOpen ? 0 : 1 }}
              />
              <span
                className="absolute block h-0.5 w-6 bg-white transition-all duration-300"
                style={{
                  transform: menuOpen
                    ? "rotate(-45deg)"
                    : "translateY(7px) rotate(0deg)",
                }}
              />
            </button>
          </span>
        </div>
      </div>
      {/* mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden w-full flex flex-col text-white">
          <a
            className="no-underline hover:opacity-80 transition-all py-2 px-6"
            href="https://hannahlovegood.github.io/tiyao/"
          >
            今日刊
          </a>
          <a
            className="no-underline hover:opacity-80 transition-all py-2 px-6"
            href="https://hannahlovegood.github.io/tiyao/feed.xml"
          >
            RSS
          </a>
          <a
            className="no-underline hover:opacity-80 transition-all py-2 px-6"
            href="https://github.com/hannahlovegood/tiyao"
          >
            GitHub
          </a>
        </div>
      )}
    </div>
  );
}
