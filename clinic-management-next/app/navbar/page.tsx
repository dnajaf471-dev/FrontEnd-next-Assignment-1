// app/components/Navbar.tsx
import React from "react";
import Link from "next/link";

const Navbar: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* ✅ Left side: Logo + MyClinic text */}
        <div className="flex items-center gap-2 cursor-pointer">
          <Link href="/" className="flex items-center gap-2">
            <img
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI3MiIgaGVpZ2h0PSI3MiIgdmlld0JveD0iMCAwIDcyIDcyIj48ZyBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIHN0cm9rZS1taXRlcmxpbWl0PSIxMCIgc3Ryb2tlLXdpZHRoPSIyIj48cGF0aCBmaWxsPSIjZmZmIiBkPSJNMjIuNSAxMmgyN3Y0OGgtMjd6bS05IDEzaDl2MzVoLTl6bTM2IDBoOXYzNWgtOXoiLz48cGF0aCBmaWxsPSIjOTJkM2Y1IiBkPSJNMjkuNSA0NGgxM3YxNmgtMTN6Ii8+PHBhdGggZmlsbD0iTTQzLjUgMjNoLTV2LTVoLTV2NWgtNXY1aDV2NWg1di01aDV6Ii8+PHBhdGggZmlsbD0ibm9uZSIgc3Ryb2tlPSIjOTJkM2Y1IiBkPSJNMTcgMzBoMnY1aC0yem0wIDEwaDJ2NWgtMnptMCAxMGgydjVoLTJ6bTM2LTIwaDJ2NWgtMnptMCAxMGgydjVoLTJ6bTAgMTBoMnY1aC0yeiIvPjwvZz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMwMDAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgc3Ryb2tlLW1pdGVybGltaXQ9IjEwIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0yMi41IDEyaDI3djQ4aC0yN3ptLTkgMTNoOXYzNWgtOXptMzYgMGg5djM1aC05eiIvPjxwYXRoIGQ9Ik0yOS41IDQ0aDEzdjE2aC0xM3pNMzYgNjBWNDRtNy41LTIxaC01di01aC01djVoLTV2NWg1djVoNXYtNWg1ek0xOSAzNWgtMnYtNW0yIDE1aC0ydi01bTIgMTVoLTJ2LTVtMzgtMTVoLTJ2LTVtMiAxNWgtMnYtNW0yIDE1aC0ydi01Ii8+PC9nPjwvc3ZnPg=="
              alt="MyClinic Logo"
              className="w-10 h-10 object-contain"
            />
            <h1 className="text-2xl font-bold text-green-600">MyClinic</h1>
          </Link>
        </div>

        {/* ✅ Right side: Navigation links */}
        <ul className="flex gap-8 font-semibold text-gray-800">
          <li className="cursor-pointer hover:text-green-500 transition">
            <Link href="/">Home</Link>
          </li>
          <li className="cursor-pointer hover:text-green-500 transition">
            <Link href="/services">Services</Link>
          </li>
          <li className="cursor-pointer hover:text-green-500 transition">
            <Link href="/about">About</Link>
          </li>
          <li className="cursor-pointer hover:text-green-500 transition">
            <Link href="/contact">Contact</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
