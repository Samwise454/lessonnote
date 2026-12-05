import React from 'react'
import { Link } from 'react-router-dom'

const Nav = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Lesson Notes', path: '/lessons' },
    // { name: 'Subjects', path: '/subjects' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <div className="navbar bg-base-100 shadow-sm px-4 md:px-8 lg:px-12 min-h-20">

      {/* LEFT: LOGO */}
      <div className="navbar-start w-auto flex-1">
        <Link to="/" className="flex items-center">
          <img
            src="/logo.png"
            alt="LessonVault"
            className="w-36 sm:w-44 h-auto object-contain"
          />
        </Link>
      </div>

      {/* RIGHT: DESKTOP NAVIGATION */}
      <div className="navbar-end w-auto flex-none">

        <ul className="hidden lg:flex items-center gap-1 xl:gap-3">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className="relative px-3 py-2 rounded-lg font-medium text-base-content whitespace-nowrap transition-colors duration-200 hover:bg-base-200 hover:text-[#0B2854] after:content-[''] after:absolute after:left-3 after:right-3 after:bottom-1 after:h-0.5 after:rounded-full after:bg-[#0B2854] after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.name}
              </Link>
            </li>
          ))}

          <li>
            <Link
              to="/login"
              className="ml-2 inline-block px-5 py-3 rounded-lg font-semibold text-white bg-[#0B2854] whitespace-nowrap transition-all duration-200 hover:bg-[#123B70] hover:-translate-y-0.5 hover:shadow-lg"
            >
              Teacher Login
            </Link>
          </li>
        </ul>

        {/* MOBILE/TABLET DROPDOWN */}
        <div className="dropdown dropdown-end lg:hidden">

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
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="rounded-lg font-medium py-3"
                >
                  {link.name}
                </Link>
              </li>
            ))}

            <div className="divider my-1"></div>

            <li>
              <Link
                to="/login"
                className="rounded-lg font-semibold text-white bg-[#0B2854] hover:bg-[#123B70] py-3"
              >
                Teacher Login
              </Link>
            </li>
          </ul>

        </div>
      </div>

    </div>
  )
}

export default Nav