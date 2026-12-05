
import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-[#0B2854] text-white">

      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* BRAND */}
          <div>
            <Link to="/" className="inline-block mb-5">
              <img
                src="/logo.png"
                alt="LessonVault"
                className="w-40 h-auto object-contain"
              />
            </Link>

            <p className="text-emerald-400 font-semibold mb-3">
              Quality Resources. Better Teaching.
            </p>

            <p className="text-blue-100/80 text-sm leading-7 max-w-xs">
              Empowering teachers with quality educational resources,
              comprehensive lesson notes and teaching materials
              for better classroom experiences.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Quick Links
              <span className="block w-10 h-1 bg-emerald-500 rounded-full mt-2"></span>
            </h3>

            <ul className="space-y-4 text-sm text-blue-100/80">
              <li>
                <Link to="/" className="hover:text-emerald-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/lessons" className="hover:text-emerald-400 transition-colors">
                  Browse Lesson Notes
                </Link>
              </li>
              {/* <li>
                <Link to="/subjects" className="hover:text-emerald-400 transition-colors">
                  Subjects
                </Link>
              </li> */}
              <li>
                <Link to="/contact" className="hover:text-emerald-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* RESOURCES */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Resources
              <span className="block w-10 h-1 bg-emerald-500 rounded-full mt-2"></span>
            </h3>

            <ul className="space-y-4 text-sm text-blue-100/80">
              {/* <li>
                <Link to="/lessons" className="hover:text-emerald-400 transition-colors">
                  Primary School Notes
                </Link>
              </li>
              <li>
                <Link to="/lessons" className="hover:text-emerald-400 transition-colors">
                  Secondary School Notes
                </Link>
              </li>
              <li>
                <Link to="/subjects" className="hover:text-emerald-400 transition-colors">
                  Browse Subjects
                </Link>
              </li> */}
              <li>
                <Link to="/signup" className="hover:text-emerald-400 transition-colors">
                  Create Teacher Account
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-emerald-400 transition-colors">
                  Teacher Login
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-lg font-bold mb-6 relative">
              Get In Touch
              <span className="block w-10 h-1 bg-emerald-500 rounded-full mt-2"></span>
            </h3>

            <p className="text-sm text-blue-100/80 leading-7 mb-5">
              Have questions, suggestions or need assistance?
              We'd love to hear from you.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-lg font-semibold text-sm transition-colors"
            >
              Contact Us
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 12h14m-7-7 7 7-7 7"
                />
              </svg>
            </Link>

          </div>

        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12 py-6 flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-sm text-blue-100/70 text-center">
            © {new Date().getFullYear()} LessonVault. All rights reserved.
          </p>

          <div className="flex items-center gap-6 text-sm text-blue-100/70">
            <Link
              to="/privacypolicy"
              className="hover:text-emerald-400 transition-colors"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="hover:text-emerald-400 transition-colors"
            >
              Terms of Use
            </Link>
          </div>

          <p className="text-sm text-emerald-400 font-medium">
            Quality Resources. Better Teaching.
          </p>

        </div>
      </div>

    </footer>
  )
}

export default Footer
