"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function LoginLayout({ children }) {
  const pathname = usePathname();

  return (
    <main className="min-h-screen flex flex-col items-center mt-24 px-4">
      <div className="w-full max-w-md">
        <h1 className="font-bold text-2xl text-center">Login</h1>

        {/* Segmented Toggle Bar */}
        <div className="grid grid-cols-2 bg-gray-100 rounded-xl my-6">
          <Link
            href="/login/admin"
            className={`py-2 text-center rounded-lg transition-colors ${
              pathname === "/login/admin"
                ? "font-bold bg-blue-500 text-white shadow-sm"
                : "text-black"
            }`}
          >
            Admin
          </Link>
          <Link
            href="/login/rider"
            className={`py-2 text-center rounded-lg transition-colors ${
              pathname === "/login/rider"
                ? "font-bold bg-blue-500 text-white shadow-sm"
                : "text-black"
            }`}
          >
            Dispatch Rider
          </Link>
        </div>

        {/* Swapping Form Content */}
        <div>{children}</div>
      </div>
    </main>
  );
}
