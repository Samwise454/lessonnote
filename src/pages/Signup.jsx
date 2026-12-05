
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import {
  faUser,
  faEnvelope,
  faLock,
  faKey,
  faEye,
  faEyeSlash,
  faBookOpen,
  faShieldHalved,
  faGraduationCap,
  faArrowRight,
  faCircleCheck,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons';

const Signup = () => {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    accessCode: '',
    password: '',
    confirmPassword: '',
    agree: false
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

    if (formData.password !== formData.confirmPassword) {
      toast.error('Your passwords do not match.');
      return;
    }

    if (formData.password.length < 8) {
      toast.error('Password must be at least 8 characters long.');
      return;
    }

    if (!formData.agree) {
      toast.error('Please accept the terms and conditions.');
      return;
    }

    // Connect your PHP/MySQL registration API here.
    // Send fullname, email, accessCode and password.
    // Validate the access code on the server before creating the account.

    toast.info('Registration service is not connected yet.');
  };

  const inputClass =
    "w-full bg-[#F8FAFC] border border-slate-200 rounded-xl py-3.5 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-green-500 focus:ring-4 focus:ring-green-500/10";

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
                Welcome to LessonVault
              </span>

              <h1 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight mt-6">
                Your Learning Journey Starts Here.
              </h1>

              <p className="text-blue-100/70 leading-8 mt-7 text-base">
                Create your account and gain access to organized
                educational materials designed to support your
                learning experience.
              </p>

            </div>

            <div className="mt-12 space-y-6">

              {[
                'Access your authorized learning materials.',
                'Explore organized subjects and lesson notes.',
                'Enjoy a secure and structured learning environment.'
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


        {/* RIGHT: SIGNUP FORM */}
        <div className="p-6 sm:p-10 lg:p-12 xl:p-14">

          {/* Mobile logo */}
          <div className="lg:hidden flex justify-center mb-8">
            <Link to="/">
              <img
                src="/logo.png"
                alt="LessonVault"
                className="w-40 h-auto object-contain"
              />
            </Link>
          </div>

          <div className="max-w-md mx-auto">

            {/* Heading */}
            <div className="mb-8">

              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-5">
                <FontAwesomeIcon
                  icon={faUserPlus}
                  className="text-green-600 text-xl"
                />
              </div>

              <h2 className="text-3xl font-extrabold text-[#0B2854]">
                Create Account
              </h2>

              <p className="text-slate-500 text-sm mt-3 leading-6">
                Join LessonVault and access your authorized
                educational resources.
              </p>

            </div>


            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full Name */}
              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>

                <div className="relative">
                  <FontAwesomeIcon
                    icon={faUser}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"
                  />

                  <input
                    type="text"
                    name="fullname"
                    value={formData.fullname}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={inputClass}
                    autoComplete="name"
                    required
                  />
                </div>

              </div>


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


              {/* Access Code */}
              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Access / Authorization Code
                </label>

                <div className="relative">
                  <FontAwesomeIcon
                    icon={faKey}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"
                  />

                  <input
                    type="text"
                    name="accessCode"
                    value={formData.accessCode}
                    onChange={handleChange}
                    placeholder="Enter your access code"
                    className={inputClass}
                    autoComplete="off"
                    required
                  />
                </div>

                <p className="text-xs text-slate-400 mt-2 leading-5">
                  Your school or administrator should provide
                  this authorization code.
                </p>

              </div>


              {/* Password */}
              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Password
                </label>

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
                    placeholder="Create a password"
                    className={`${inputClass} pr-12`}
                    autoComplete="new-password"
                    minLength={8}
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

                <p className="text-xs text-slate-400 mt-2">
                  Use at least 8 characters.
                </p>

              </div>


              {/* Confirm Password */}
              <div>

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Confirm Password
                </label>

                <div className="relative">

                  <FontAwesomeIcon
                    icon={faLock}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-sm"
                  />

                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    className={`${inputClass} pr-12`}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0B2854]"
                  >
                    <FontAwesomeIcon
                      icon={showConfirmPassword ? faEyeSlash : faEye}
                    />
                  </button>

                </div>

              </div>


              {/* Terms */}
              <div className="flex items-start gap-3 pt-1">

                <input
                  type="checkbox"
                  name="agree"
                  checked={formData.agree}
                  onChange={handleChange}
                  className="checkbox checkbox-sm checkbox-success mt-0.5 shrink-0"
                  required
                />

                <label className="text-xs text-slate-500 leading-6">
                  I agree to LessonVault's{' '}
                  <Link
                    to="/terms"
                    className="text-green-700 font-semibold hover:underline"
                  >
                    Terms and Conditions
                  </Link>{' '}
                  and{' '}
                  <Link
                    to="/privacy"
                    className="text-green-700 font-semibold hover:underline"
                  >
                    Privacy Policy
                  </Link>.
                </label>

              </div>


              {/* Submit */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#0B2854] hover:bg-[#123B70] text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/10 transition-all duration-300 hover:-translate-y-0.5"
              >
                Create My Account
                <FontAwesomeIcon icon={faArrowRight} />
              </button>

            </form>


            {/* Login link */}
            <div className="text-center mt-8">

              <p className="text-sm text-slate-500">
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="text-green-700 font-bold hover:text-green-800"
                >
                  Sign In
                </Link>
              </p>

            </div>


            {/* Security notice */}
            <div className="mt-8 p-4 bg-green-50 border border-green-100 rounded-xl flex items-start gap-3">

              <FontAwesomeIcon
                icon={faShieldHalved}
                className="text-green-600 mt-1"
              />

              <div>
                <p className="text-sm font-bold text-[#0B2854]">
                  Your Learning, Protected.
                </p>

                <p className="text-xs text-slate-500 mt-1 leading-5">
                  Only users with valid authorization can access
                  protected learning materials on LessonVault.
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Signup;
