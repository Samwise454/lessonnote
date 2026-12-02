
import React from 'react'

const Nav = () => {
  return (
    <div className="navbar bg-base-100 shadow-sm px-4 md:px-8 lg:px-12 min-h-20">

      {/* LEFT: LOGO */}
      <div className="navbar-start">
        <a href="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="LessonVault"
            className="w-36 sm:w-44 h-auto object-contain"
          />
        </a>
      </div>

      {/* RIGHT: DROPDOWN */}
      <div className="navbar-end">
        <div className="dropdown dropdown-end">

          <button
            tabIndex={0}
            type="button"
            aria-label="Open navigation menu"
            className="btn btn-ghost btn-circle hover:bg-base-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-6 h-6 text-base-content"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <ul
            tabIndex={0}
            className="dropdown-content menu bg-base-100 rounded-xl z-50 mt-4 w-60 p-3 shadow-xl border border-base-200 gap-1"
          >
            <li>
              <a href="/" className="rounded-lg font-medium py-3">
                Home
              </a>
            </li>

            <li>
              <a href="/lessons" className="rounded-lg font-medium py-3">
                Browse Lesson Notes
              </a>
            </li>

            <li>
              <a href="/subjects" className="rounded-lg font-medium py-3">
                Subjects
              </a>
            </li>

            <li>
              <a href="/about" className="rounded-lg font-medium py-3">
                About Us
              </a>
            </li>

            <li>
              <a href="/contact" className="rounded-lg font-medium py-3">
                Contact
              </a>
            </li>

            <div className="divider my-1"></div>

            <li>
              <a
                href="/login"
                className="rounded-lg font-semibold text-white bg-[#0B2854] hover:bg-[#123B70] py-3"
              >
                Teacher Login
              </a>
            </li>
          </ul>

        </div>
      </div>

    </div>
  )
}

export default Nav
