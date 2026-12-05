
import React from 'react';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBookOpen,
  faShieldHalved,
  faGraduationCap,
  faUsers,
  faLock,
  faFolderOpen,
  faChalkboardTeacher,
  faArrowRight,
  faCheckCircle,
  faBullseye,
  faEye,
  faLightbulb,
  faQuoteLeft,
  faKey,
  faLaptop
} from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const features = [
    {
      icon: faShieldHalved,
      title: 'Protected Learning Materials',
      description:
        'Learning resources are made available through authorized access, helping schools and teachers manage who can view their materials.',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50'
    },
    {
      icon: faFolderOpen,
      title: 'Organized Resources',
      description:
        'Lesson notes and educational materials are arranged in an organized way, making it easier for pupils to find what they need.',
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    },
    {
      icon: faUsers,
      title: 'Controlled Access',
      description:
        'Access is designed around authorization, helping ensure that learning resources reach the pupils they are intended for.',
      color: 'text-purple-600',
      bg: 'bg-purple-50'
    },
    {
      icon: faLaptop,
      title: 'Convenient Learning',
      description:
        'Pupils can access their learning materials online, making educational resources easier to reach when needed.',
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    }
  ];

  const values = [
    {
      icon: faBullseye,
      title: 'Purpose',
      description:
        'To make quality educational resources easier to organize, distribute and access.'
    },
    {
      icon: faEye,
      title: 'Our Vision',
      description:
        'To support a learning environment where teachers and pupils can make better use of digital educational resources.'
    },
    {
      icon: faLightbulb,
      title: 'Our Approach',
      description:
        'We combine simple technology, organized content and controlled access to make digital learning more practical.'
    }
  ];

  return (
    <div className="bg-[#F6F9FD] text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative bg-[#0B2854] text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-24 -right-20 w-96 h-96 rounded-full border-[40px] border-white"></div>
          <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full border-[40px] border-emerald-400"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-28">
          <div className="max-w-3xl mx-auto text-center animate__animated animate__fadeInUp">

            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-emerald-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <FontAwesomeIcon icon={faBookOpen} />
              Get to Know LessonVault
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Making Learning
              <span className="block text-emerald-400">More Accessible.</span>
            </h1>

            <p className="text-slate-200 text-base sm:text-lg leading-8 max-w-2xl mx-auto">
              LessonVault provides a convenient digital space where teachers
              can share educational materials and authorized pupils can access
              the resources they need to learn better.
            </p>

            <div className="flex flex-wrap justify-center gap-4 mt-9">
              <Link
                to="/signup"
                className="btn bg-emerald-500 hover:bg-emerald-600 text-white border-none px-7 rounded-lg"
              >
                Get Started
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <Link
                to="/"
                className="btn btn-outline border-white/40 text-white hover:bg-white hover:text-[#0B2854] rounded-lg px-7"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          <div className="animate__animated animate__fadeInLeft">
            <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs">
              Who We Are
            </span>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2854] mt-3 mb-6 leading-tight">
              A Better Way to Share and Access Learning Materials
            </h2>

            <p className="text-slate-600 leading-8 mb-5">
              LessonVault is a digital learning resource platform built to
              simplify how educational materials are organized, shared and
              accessed.
            </p>

            <p className="text-slate-600 leading-8 mb-5">
              We understand the important role teachers play in shaping the
              future of pupils. We also recognize the need for reliable,
              well-organized learning materials that pupils can easily access.
            </p>

            <p className="text-slate-600 leading-8">
              That is why LessonVault brings teachers and pupils together in
              one convenient platform, with an emphasis on organized resources
              and authorized access.
            </p>

            <div className="mt-8 flex flex-col gap-4">
              {[
                'Educational materials organized for easy access',
                'Access designed for authorized pupils',
                'A convenient digital learning experience'
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-3">
                  <FontAwesomeIcon
                    icon={faCheckCircle}
                    className="text-emerald-500 mt-1"
                  />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* VISUAL CARD */}
          <div className="relative animate__animated animate__fadeInRight">
            <div className="absolute -top-5 -right-5 w-28 h-28 bg-emerald-100 rounded-2xl -z-0"></div>
            <div className="absolute -bottom-5 -left-5 w-28 h-28 bg-blue-100 rounded-2xl -z-0"></div>

            <div className="relative bg-white rounded-3xl shadow-xl border border-slate-100 p-7 sm:p-10">
              <div className="flex items-center justify-between mb-9">
                <div className="flex items-center gap-3">
                  <img
                    src="/logo.png"
                    alt="LessonVault"
                    className="w-12 h-12 object-contain"
                  />
                  <div>
                    <h3 className="font-extrabold text-[#0B2854] text-lg">
                      LessonVault
                    </h3>
                    <p className="text-xs text-slate-400">
                      Digital Learning Resources
                    </p>
                  </div>
                </div>

                <span className="text-emerald-600 bg-emerald-50 text-xs font-bold px-3 py-2 rounded-full">
                  <FontAwesomeIcon icon={faLock} className="mr-1" />
                  Protected
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#0B2854] mb-2">
                Your Learning Space
              </h3>
              <p className="text-sm text-slate-500 mb-6">
                A simple way to access your learning resources.
              </p>

              <div className="space-y-3">
                {[
                  { name: 'Mathematics', detail: 'Lesson Notes', icon: '📐' },
                  { name: 'English Language', detail: 'Study Materials', icon: '📖' },
                  { name: 'Basic Science', detail: 'Learning Resources', icon: '🔬' }
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 bg-white rounded-lg flex items-center justify-center text-xl shadow-sm">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-slate-700">
                          {item.name}
                        </h4>
                        <p className="text-xs text-slate-400">{item.detail}</p>
                      </div>
                    </div>

                    <FontAwesomeIcon
                      icon={faLock}
                      className="text-slate-400"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 bg-emerald-50 rounded-xl p-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                  <FontAwesomeIcon icon={faKey} />
                </div>
                <div>
                  <p className="text-sm font-bold text-emerald-800">
                    Authorized Access
                  </p>
                  <p className="text-xs text-emerald-700">
                    Learning resources for approved pupils.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs">
              What Makes Us Different
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2854] mt-3 mb-4">
              Learning Resources, Simplified
            </h2>
            <p className="text-slate-500 leading-7">
              We focus on making educational materials easier to manage,
              discover and access.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-[#F8FAFD] border border-slate-100 rounded-2xl p-7 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center text-2xl mb-6`}>
                  <FontAwesomeIcon icon={feature.icon} />
                </div>

                <h3 className="font-bold text-[#0B2854] text-lg mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-slate-500 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* MISSION, VISION AND APPROACH */}
      <section className="py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">

          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs">
              What Guides Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2854] mt-3">
              Our Purpose and Values
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0B2854] text-emerald-400 flex items-center justify-center text-2xl mb-6">
                  <FontAwesomeIcon icon={value.icon} />
                </div>

                <h3 className="text-xl font-extrabold text-[#0B2854] mb-3">
                  {value.title}
                </h3>

                <p className="text-slate-500 leading-7">
                  {value.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="px-5 sm:px-8 pb-20">
        <div className="max-w-7xl mx-auto bg-[#0B2854] rounded-3xl px-7 sm:px-12 py-14 md:py-16 text-center relative overflow-hidden">

          <div className="absolute top-0 right-0 w-64 h-64 rounded-full border-[35px] border-white/5 -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full border-[30px] border-emerald-400/10 translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative">
            <FontAwesomeIcon
              icon={faGraduationCap}
              className="text-emerald-400 text-4xl mb-5"
            />

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5">
              Quality Resources. Better Teaching.
            </h2>

            <p className="text-slate-300 max-w-2xl mx-auto leading-7 mb-8">
              Be part of a better way to share and access educational
              materials. Join LessonVault and make learning resources work
              better for everyone.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/signup"
                className="btn bg-emerald-500 hover:bg-emerald-600 text-white border-none rounded-lg px-7"
              >
                Create an Account
                <FontAwesomeIcon icon={faArrowRight} />
              </Link>

              <Link
                to="/login"
                className="btn btn-outline border-white/40 text-white hover:bg-white hover:text-[#0B2854] rounded-lg px-7"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
