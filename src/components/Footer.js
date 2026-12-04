import Link from "next/link";
import { HeartHandshake, ArrowUpRight } from "lucide-react";

import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand Information */}
        <div className="sm:col-span-2 lg:col-span-2">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg shadow-purple-200">
              <HeartHandshake size={24} />
            </div>

            <h2 className="text-2xl font-extrabold text-slate-900">
              Impact<span className="text-purple-600">Hub</span>
            </h2>
          </Link>

          <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
            Bringing people together to create positive change. Discover
            meaningful community events, connect with people and make a
            difference in your neighborhood.
          </p>

          {/* Social Icons */}
          <div className="mt-6 flex gap-3">
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-blue-600 hover:text-white"
            >
              <FaFacebook size={19} />
            </a>

            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-purple-600 hover:text-white"
            >
              <FaInstagram size={19} />
            </a>

            <a
              href="#"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-blue-600 hover:text-white"
            >
              <FaLinkedin size={19} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 font-bold text-slate-900">Quick Links</h3>

          <div className="flex flex-col gap-4">
            <Link
              href="/"
              className="text-sm text-slate-500 transition hover:text-blue-600"
            >
              Home
            </Link>

            <Link
              href="/events"
              className="text-sm text-slate-500 transition hover:text-blue-600"
            >
              Upcoming Events
            </Link>

            <Link
              href="/signup"
              className="text-sm text-slate-500 transition hover:text-blue-600"
            >
              Create Account
            </Link>
          </div>
        </div>

        {/* Get Involved */}
        <div>
          <h3 className="mb-5 font-bold text-slate-900">Get Involved</h3>

          <div className="flex flex-col gap-4">
            <Link
              href="/create-event"
              className="flex items-center gap-1 text-sm text-slate-500 transition hover:text-purple-600"
            >
              Create an Event
              <ArrowUpRight size={14} />
            </Link>

            <Link
              href="/events"
              className="text-sm text-slate-500 transition hover:text-purple-600"
            >
              Join an Event
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row lg:px-8">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} ImpactHub. All rights reserved.
          </p>

          <p className="text-xs font-medium text-slate-500">
            Together, we make a difference.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
