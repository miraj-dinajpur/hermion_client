import Link from "next/link";
import { HeartHandshake, ArrowUpRight, Menu } from "lucide-react";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-200">
            <HeartHandshake size={23} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
              Impact<span className="text-purple-600">Hub</span>
            </h1>
            <p className="text-[10px] font-medium tracking-wider text-slate-500">
              MAKE A DIFFERENCE
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
          >
            Home
          </Link>

          <Link
            href="/events"
            className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
          >
            Upcoming Events
          </Link>

          <Link
            href="/#about"
            className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
          >
            About Us
          </Link>
        </div>

        {/* Authentication Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/signin"
            className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
          >
            Sign In
          </Link>

          <Link
            href="/signup"
            className="group flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:shadow-purple-200"
          >
            Sign Up
            <ArrowUpRight
              size={16}
              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* Mobile Navigation */}
        <details className="relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200">
            <Menu size={23} />
          </summary>

          <div className="absolute right-0 top-14 w-64 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              >
                Home
              </Link>

              <Link
                href="/events"
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              >
                Upcoming Events
              </Link>

              <Link
                href="/#about"
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              >
                About Us
              </Link>

              <div className="my-2 border-t border-slate-100" />

              <Link
                href="/signin"
                className="rounded-lg px-3 py-2.5 text-center text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Sign In
              </Link>

              <Link
                href="/signup"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Sign Up
              </Link>
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
};

export default Navbar;
