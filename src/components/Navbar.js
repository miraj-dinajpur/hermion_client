"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

import {
  HeartHandshake,
  ArrowUpRight,
  Menu,
  LogOut,
  CalendarPlus,
  ClipboardList,
  CalendarCheck,
  User,
} from "lucide-react";

const Navbar = () => {
  const router = useRouter();

  const { data: session, isPending } = authClient.useSession();

  const [isSigningOut, setIsSigningOut] = useState(false);

  const user = session?.user;

  // Sign Out
  const handleSignOut = async () => {
    try {
      setIsSigningOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        toast.error(error.message || "Sign out failed!");
        return;
      }

      toast.success("Signed out successfully!");

      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Sign Out Error:", error);
      toast.error("Something went wrong!");
    } finally {
      setIsSigningOut(false);
    }
  };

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

        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="/"
            className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
          >
            Home
          </Link>

          {user && (
            <>
              <Link
                href="/create-event"
                className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
              >
                Create Event
              </Link>

              <Link
                href="/manage-events"
                className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
              >
                Manage Events
              </Link>

              <Link
                href="/joined-events"
                className="text-sm font-semibold text-slate-700 transition hover:text-blue-600"
              >
                Joined Events
              </Link>
            </>
          )}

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

        {/* Desktop Authentication */}
        <div className="hidden items-center gap-3 md:flex">
          {isPending ? (
            <div className="h-10 w-28 animate-pulse rounded-xl bg-slate-100" />
          ) : user ? (
            <details className="group relative">
              {/* Profile Picture */}
              <summary
                title={user.name}
                className="flex cursor-pointer list-none items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50"
              >
                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-purple-200 bg-gradient-to-br from-blue-500 to-purple-600 text-sm font-bold text-white">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Profile"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    user.name?.charAt(0).toUpperCase() || <User size={18} />
                  )}
                </div>

                <span className="max-w-28 truncate text-sm font-semibold text-slate-700">
                  {user.name}
                </span>
              </summary>

              {/* Profile Dropdown */}
              <div className="absolute right-0 top-14 z-50 w-72 rounded-2xl border border-slate-100 bg-white p-3 shadow-xl">
                {/* User Information */}
                <div className="border-b border-slate-100 px-3 py-3">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {user.name}
                  </p>

                  <p className="mt-1 truncate text-xs text-slate-500">
                    {user.email}
                  </p>
                </div>

                {/* Private Routes */}
                <div className="space-y-1 py-3">
                  <Link
                    href="/create-event"
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    <CalendarPlus size={18} />
                    Create Event
                  </Link>

                  <Link
                    href="/manage-events"
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-purple-50 hover:text-purple-600"
                  >
                    <ClipboardList size={18} />
                    Manage Events
                  </Link>

                  <Link
                    href="/joined-events"
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-purple-50 hover:text-purple-600"
                  >
                    <CalendarCheck size={18} />
                    Joined Events
                  </Link>
                </div>

                {/* Sign Out */}
                <div className="border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={isSigningOut}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={18} />
                    {isSigningOut ? "Signing Out..." : "Sign Out"}
                  </button>
                </div>
              </div>
            </details>
          ) : (
            <>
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
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        <details className="relative md:hidden">
          <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200">
            <Menu size={23} />
          </summary>

          <div className="absolute right-0 top-14 z-50 w-72 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl">
            <div className="flex flex-col gap-2">
              <Link
                href="/"
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
              >
                Home
              </Link>

              {user && (
                <>
                  <Link
                    href="/create-event"
                    className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  >
                    Create Event
                  </Link>

                  <Link
                    href="/manage-events"
                    className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-600"
                  >
                    Manage Events
                  </Link>

                  <Link
                    href="/joined-events"
                    className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-600"
                  >
                    Joined Events
                  </Link>
                </>
              )}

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

              {isPending ? (
                <div className="h-10 animate-pulse rounded-xl bg-slate-100" />
              ) : user ? (
                <>
                  {/* Mobile Profile Information */}
                  <div className="flex items-center gap-3 px-3 py-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-blue-500 to-purple-600 font-bold text-white">
                      {user.image ? (
                        <img
                          src={user.image}
                          alt={user.name || "Profile"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        user.name?.charAt(0).toUpperCase() || <User size={20} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/create-event"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  >
                    <CalendarPlus size={18} />
                    Create Event
                  </Link>

                  <Link
                    href="/manage-events"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-600"
                  >
                    <ClipboardList size={18} />
                    Manage Events
                  </Link>

                  <Link
                    href="/joined-events"
                    className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-purple-50 hover:text-purple-600"
                  >
                    <CalendarCheck size={18} />
                    Joined Events
                  </Link>

                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={isSigningOut}
                    className="mt-2 flex w-full items-center gap-3 rounded-lg border-t border-slate-100 px-3 py-3 text-sm font-semibold text-red-500 hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={18} />
                    {isSigningOut ? "Signing Out..." : "Sign Out"}
                  </button>
                </>
              ) : (
                <>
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
                </>
              )}
            </div>
          </div>
        </details>
      </nav>
    </header>
  );
};

export default Navbar;
