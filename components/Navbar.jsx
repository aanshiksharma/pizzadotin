"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BsList, BsXLg } from "react-icons/bs";

const navs = [
  { url: "/", label: "Home" },
  { url: "/menu", label: "Menu" },
  { url: "/contact", label: "Contact" },
];

function Navbar() {
  const [navbarOpen, setNavbarOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => href === pathname;

  return (
    <>
      <header className="border-b border-foreground/20 bg-transparent fixed inset-0 bottom-auto z-99 backdrop-blur-2xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <Link href={"/"} className="logo">
            <span className="text-accent text-xl font-semibold">
              PizzaDotIn
            </span>
          </Link>

          <nav className={`sm:flex hidden items-center gap-6`}>
            {navs.map(({ url, label }, index) => (
              <Link
                key={index}
                href={url}
                className={`hover:text-accent transition ease-out duration-300 ${
                  isActive(url) ? "text-accent" : "text-foreground"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <button
            className="sm:hidden block text-2xl"
            onClick={() => setNavbarOpen(true)}
          >
            <BsList />
          </button>
        </div>
      </header>

      <div
        className={`${
          navbarOpen ? "pointer-events-auto" : "pointer-events-none"
        } sm:hidden fixed inset-0 z-100 bg-transparent`}
        onClick={() => {
          setNavbarOpen(false);
        }}
      >
        <aside
          className={`absolute top-0 right-0 z-100 w-2/3 h-screen bg-background/20 backdrop-blur-lg transition ease-out duration-300 ${
            navbarOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button
            className="text-2xl absolute right-4 top-3.5 z-100"
            onClick={() => setNavbarOpen(false)}
          >
            <BsXLg />
          </button>

          <nav
            className={`flex flex-col items-start gap-8 px-6 py-20 text-xl  h-full`}
          >
            {navs.map(({ url, label }, index) => (
              <Link
                key={index}
                href={url}
                className={`hover:text-accent transition ease-out duration-300 ${
                  isActive(url) ? "text-accent" : "text-foreground"
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}

export default Navbar;
