
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  faEnvelope,
  faLock,
  faEye,
  faEyeSlash,
  faBookOpen,
  faShieldHalved,
  faGraduationCap,
  faArrowRight,
  faCircleCheck,
  faSignInAlt,
  faKey
} from '@fortawesome/free-solid-svg-icons';

const Login = () => {

  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email.trim() || !formData.password) {
      toast.error('Please enter your email and password.');
      return;
    }

    // Connect your PHP/MySQL login API here.
    // Send email and password to the backend.
    // Verify credentials and authorization server-side.
    // If remember is true, implement an appropriate
    // secure persistent login mechanism on the backend.

    toast.info('Login service is not connected yet.');
  };

  const inputClass =
    "w-full bg-[#F8FAFC] border border-slate-200 rounded-xl py-3.5 pl-11 pr-12 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10";

  return (
    <div className="min-h-screen bg-[#F6F9FD] flex items-center justify-center px-4 py-10 sm:py-14">

      <div className="w-full max-w-6xl grid lg:grid-cols-2 bg-white rounded-[28px] overflow-hidden shadow-2xl shadow-blue-900/10 border border-slate-100 animate__animated animate__fadeIn">

        {/* LEFT: BRANDING PANEL */}
        <div className="hidden lg:flex flex-col justify-between bg-[#0B2854] p-12 xl:p-16 relative overflow-hidden">

          {/* Decorative circles */}
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-green-500/10"></div>
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-blue-400/10"></div>

          <div className="relative z-10">

            <Link to="/" className="inline-block bg-white rounded-xl p-3">
              <img
                src="/logo.png"
                alt="LessonVault"
                className="w-44 h-auto object-contain"
              />
            </Link>

            <div className="mt-20">

              <span className="inline-flex items-center gap-2 text-green-400 text-sm font-bold uppercase tracking-widest">
                <FontAwesomeIcon icon={faGraduationCap} />
                Welcome Back
              </span>

              <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight mt-6">
                Continue Your
                <span className="block text-green-400 mt-2">
                  Learning Journey.
                </span>
              </h1>

              <p className="text-blue-100/70 leading-8 mt-7 text-base">
                Your learning resources are just a sign-in away.
                Access your authorized lesson materials and continue
                building your knowledge with LessonVault.
              </p>

            </div>

            <div className="mt-12 space-y-6">

              {[
                'Access your available lesson materials.',
                'Explore your subjects and academic resources.',
                'Enjoy a secure and organized learning experience.'
              ].map((item, index) => (

                <div key={index} className="flex items-center gap-4">

                  <div className="w-8 h-8 rounded-full bg-green-500/15 flex items-center justify-center shrink-0">
                    <FontAwesomeIcon
                      icon={faCircleCheck}
                      className="text-green-400 text-sm"
                    />
                  </div>

                  <p className="text-blue-100/90 text-sm">
                    {item}
                  </p>

                </div>

              ))}

            </div>

          </div>

          <div className="relative z-10 mt-16 pt-6 border-t border-white/10">

            <div className="flex items-center gap-3 text-blue-200/60 text-xs">
              <FontAwesomeIcon icon={faShieldHalved} />
              Secure Learning. Better Education.
            </div>

          </div>

        </div>


        {/* RIGHT: LOGIN FORM */}
        <div className="p-6 sm:p-10 lg:p-12 xl:p-14 flex items-center">

          <div className="max-w-md w-full mx-auto">

            {/* Mobile logo */}
            <div className="lg:hidden flex justify-center mb-10">
              <Link to="/">
                <img
                  src="/logo.png"
                  alt="LessonVault"
                  className="w-40 h-auto object-contain"
                />
              </Link>
            </div>

            {/* Heading */}
            <div className="mb-9">

              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-5">
                <FontAwesomeIcon
                  icon={faSignInAlt}
                  className="text-green-600 text-xl"
                />
              </div>

              <h2 className="text-3xl font-extrabold text-[#0B2854]">
                Welcome Back!
              </h2>

              <p className="text-slate-500 text-sm mt-3 leading-6">
                Sign in to access your authorized learning materials.
              </p>

            </div>


            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Email */}
              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"
                  />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    className={inputClass}
                    autoComplete="email"
                    required
                  />

                </div>

              </div>


              {/* Password */}
              <div>

                <div className="flex items-center justify-between mb-2">

                  <label className="block text-sm font-semibold text-slate-700">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-green-700 hover:text-green-800 transition-colors"
                  >
                    Forgot Password?
                  </Link>

                </div>

                <div className="relative">

                  <FontAwesomeIcon
                    icon={faLock}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"
                  />

                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    className={inputClass}
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B2854]"
                  >
                    <FontAwesomeIcon
                      icon={showPassword ? faEyeSlash : faEye}
                    />
                  </button>

                </div>

              </div>


              {/* Remember Me */}
              <div className="flex items-center gap-3">

                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                  className="checkbox checkbox-sm checkbox-success"
                />

                <label className="text-sm text-slate-500">
                  Remember me
                </label>

              </div>


              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#0B2854] hover:bg-[#123B70] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                Sign In to Your Account
                <FontAwesomeIcon icon={faArrowRight} />
              </button>

            </form>


            {/* Signup Link */}
            <div className="text-center mt-9">

              <p className="text-sm text-slate-500">
                Don't have an account?{' '}
                <Link
                  to="/signup"
                  className="text-green-700 font-bold hover:text-green-800"
                >
                  Create Account
                </Link>
              </p>

            </div>


            {/* Security Notice */}
            <div className="mt-10 p-4 bg-green-50 border border-green-100 rounded-xl flex items-start gap-3">

              <FontAwesomeIcon
                icon={faShieldHalved}
                className="text-green-600 mt-1"
              />

              <div>

                <p className="text-sm font-bold text-[#0B2854]">
                  Secure Access Guaranteed.
                </p>

                <p className="text-xs text-slate-500 mt-1 leading-5">
                  Your account provides access only to learning
                  materials you are authorized to view.
                </p>

              </div>

            </div>


            {/* Footer link */}
            <div className="text-center mt-8">

              <Link
                to="/"
                className="text-xs text-slate-400 hover:text-green-700 transition-colors"
              >
                <FontAwesomeIcon icon={faBookOpen} className="mr-2" />
                Back to LessonVault Home
              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Login;
