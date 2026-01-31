// components/Navbar.js
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 left-0 bg-white/90 backdrop-blur-md shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          KuangSiTour
        </Link>

        {/* Links */}
        <div className="space-x-6 hidden md:flex">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            home
          </Link>
          <Link
            href="/about"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            About
          </Link>
          <Link
            href="/places"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            Places
          </Link>
          <Link
            href="/map"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            Map
          </Link>
          <Link
            href="/review"
            className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
          >
            Review
          </Link>
          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow transition"
          >
            Login
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button className="text-gray-700 hover:text-blue-600 focus:outline-none">
            {/* Hamburger Icon */}
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
