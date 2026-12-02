
import React from 'react';
import Nav from './components/Nav';
import Footer from './components/Footer';

import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'animate.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBookOpen,
  faShieldHalved,
  faLock,
  faGraduationCap,
  faArrowRight,
  faFilePdf,
  faCircleCheck,
  faKey,
  faCloudArrowUp,
  faUserCheck,
  faFolderOpen,
  faChalkboardUser,
  faLaptop,
  faLayerGroup
} from '@fortawesome/free-solid-svg-icons';

const Home = () => {

  const features = [
    {
      icon: faShieldHalved,
      title: 'Protected Learning Materials',
      description:
        'Learning resources are protected and made available only to pupils with the appropriate access authorization.',
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      icon: faBookOpen,
      title: 'Organized Lesson Notes',
      description:
        'Find learning materials arranged by class, subject and academic term for a seamless learning experience.',
      color: 'text-blue-700',
      bg: 'bg-blue-50'
    },
    {
      icon: faUserCheck,
      title: 'Authorized Access',
      description:
        'Your access credentials determine which learning resources you can view and use.',
      color: 'text-amber-600',
      bg: 'bg-amber-50'
    }
  ];

  const steps = [
    {
      number: '01',
      icon: faKey,
      title: 'Get Authorized',
      description:
        'Obtain your access credentials from your school or the appropriate administrator.'
    },
    {
      number: '02',
      icon: faLaptop,
      title: 'Sign In',
      description:
        'Log in to LessonVault using your authorized account details.'
    },
    {
      number: '03',
      icon: faFolderOpen,
      title: 'Access Your Materials',
      description:
        'Explore your available classes, subjects and lesson materials.'
    }
  ];

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      <div className="min-h-screen bg-white text-slate-800 overflow-x-hidden">

        <Nav />

        {/* HERO SECTION */}
        <section className="relative bg-[#F6F9FD] overflow-hidden">

          {/* Background decorations */}
          <div className="absolute -top-32 -right-20 w-96 h-96 bg-green-100/50 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-32 -left-20 w-96 h-96 bg-blue-100/60 rounded-full blur-3xl"></div>

          <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24 lg:py-28">

            <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-center">

              {/* Hero text */}
              <div className="animate__animated animate__fadeInUp">

                <div className="inline-flex items-center gap-2 bg-green-50 border border-green-100 text-green-700 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold mb-7">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  Your Learning Resources, All in One Place
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[60px] font-extrabold leading-[1.12] tracking-tight text-[#0B2854]">
                  Learning Made
                  <span className="block text-green-600 mt-2">
                    Simpler & Smarter.
                  </span>
                </h1>

                <p className="mt-7 text-base sm:text-lg text-slate-600 leading-8 max-w-xl">
                  Welcome to LessonVault, your trusted digital learning
                  resource platform. Access organized lesson materials,
                  study resources and educational content made available
                  specifically for authorized pupils.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-9">

                  <a
                    href="/login"
                    className="inline-flex items-center justify-center gap-3 bg-[#0B2854] hover:bg-[#123B70] text-white px-7 py-4 rounded-xl font-semibold shadow-lg shadow-blue-900/10 transition-all duration-300 hover:-translate-y-1"
                  >
                    Access Your Materials
                    <FontAwesomeIcon icon={faArrowRight} />
                  </a>

                  <a
                    href="#how-it-works"
                    className="inline-flex items-center justify-center gap-3 bg-white border border-slate-200 hover:border-green-500 text-[#0B2854] px-7 py-4 rounded-xl font-semibold transition-all duration-300"
                  >
                    How It Works
                    <FontAwesomeIcon icon={faBookOpen} />
                  </a>

                </div>

                {/* Trust indicators */}
                <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-10 text-sm text-slate-600">

                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faCircleCheck}
                      className="text-green-600"
                    />
                    Organized Resources
                  </div>

                  <div className="flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faLock}
                      className="text-green-600"
                    />
                    Controlled Access
                  </div>

                </div>

              </div>

              {/* Hero illustration */}
              <div className="relative animate__animated animate__fadeInRight">

                <div className="absolute inset-0 bg-green-200/30 rounded-[40px] rotate-3 scale-95"></div>

                <div className="relative bg-white rounded-[30px] p-6 sm:p-9 shadow-2xl shadow-blue-900/10 border border-slate-100">

                  {/* Illustration header */}
                  <div className="flex justify-between items-center mb-8">

                    <div>
                      <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest">
                        Learning Dashboard
                      </p>
                      <h3 className="text-xl font-bold text-[#0B2854] mt-1">
                        Your Resources
                      </h3>
                    </div>

                    <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={faGraduationCap}
                        className="text-green-600 text-xl"
                      />
                    </div>

                  </div>

                  {/* Dashboard overview */}
                  <div className="grid grid-cols-2 gap-4 mb-7">

                    <div className="bg-[#F3F7FC] rounded-2xl p-5">
                      <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
                        <FontAwesomeIcon
                          icon={faBookOpen}
                          className="text-[#0B2854]"
                        />
                      </div>
                      <p className="text-xs text-slate-500">Learning</p>
                      <p className="font-bold text-[#0B2854] text-lg">
                        Resources
                      </p>
                    </div>

                    <div className="bg-green-50 rounded-2xl p-5">
                      <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-4">
                        <FontAwesomeIcon
                          icon={faFolderOpen}
                          className="text-green-700"
                        />
                      </div>
                      <p className="text-xs text-slate-500">Organized</p>
                      <p className="font-bold text-green-800 text-lg">
                        Subjects
                      </p>
                    </div>

                  </div>

                  {/* Sample lesson resources */}
                  <div className="space-y-3">

                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-[#0B2854]">
                        Your Learning Library
                      </h4>
                      <FontAwesomeIcon
                        icon={faLayerGroup}
                        className="text-slate-400"
                      />
                    </div>

                    {[
                      { subject: 'Mathematics', detail: 'Lesson materials', color: 'bg-blue-100 text-blue-700' },
                      { subject: 'English Language', detail: 'Lesson materials', color: 'bg-green-100 text-green-700' },
                      { subject: 'Basic Science', detail: 'Lesson materials', color: 'bg-amber-100 text-amber-700' }
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:border-green-200 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${item.color}`}>
                            <FontAwesomeIcon icon={faFilePdf} />
                          </div>

                          <div className="min-w-0">
                            <p className="font-semibold text-sm text-[#0B2854]">
                              {item.subject}
                            </p>
                            <p className="text-xs text-slate-400">
                              {item.detail}
                            </p>
                          </div>
                        </div>

                        <FontAwesomeIcon
                          icon={faLock}
                          className="text-green-600 text-sm"
                        />
                      </div>
                    ))}

                  </div>

                  {/* Security indicator */}
                  <div className="mt-6 bg-[#0B2854] rounded-2xl p-4 flex items-center gap-4">

                    <div className="w-11 h-11 shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
                      <FontAwesomeIcon
                        icon={faShieldHalved}
                        className="text-green-400 text-xl"
                      />
                    </div>

                    <div>
                      <p className="text-white font-semibold text-sm">
                        Access-Controlled Resources
                      </p>
                      <p className="text-blue-100/70 text-xs mt-1">
                        Materials are available according to your authorization.
                      </p>
                    </div>

                  </div>

                </div>

                {/* Floating badge */}
                <div className="absolute -bottom-6 -left-3 sm:-left-7 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3 border border-slate-100 animate__animated animate__fadeInUp animate__delay-1s">

                  <div className="w-11 h-11 bg-green-100 rounded-xl flex items-center justify-center">
                    <FontAwesomeIcon
                      icon={faLock}
                      className="text-green-700"
                    />
                  </div>

                  <div>
                    <p className="font-bold text-[#0B2854] text-sm">
                      Authorized Access
                    </p>
                    <p className="text-xs text-slate-500">
                      Learning with confidence
                    </p>
                  </div>

                </div>

              </div>

            </div>
          </div>
        </section>


        {/* INTRODUCTION STRIP */}
        <section className="bg-[#0B2854] py-7">

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 text-center sm:text-left">

              <div className="flex items-center justify-center sm:justify-start gap-4">
                <FontAwesomeIcon
                  icon={faBookOpen}
                  className="text-green-400 text-2xl"
                />
                <div>
                  <p className="text-white font-bold text-sm">
                    Quality Resources
                  </p>
                  <p className="text-blue-200 text-xs mt-1">
                    Learning materials in one place
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-4">
                <FontAwesomeIcon
                  icon={faShieldHalved}
                  className="text-green-400 text-2xl"
                />
                <div>
                  <p className="text-white font-bold text-sm">
                    Secure Access
                  </p>
                  <p className="text-blue-200 text-xs mt-1">
                    Resources for authorized pupils
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-4">
                <FontAwesomeIcon
                  icon={faGraduationCap}
                  className="text-green-400 text-2xl"
                />
                <div>
                  <p className="text-white font-bold text-sm">
                    Better Learning
                  </p>
                  <p className="text-blue-200 text-xs mt-1">
                    Supporting effective education
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>


        {/* FEATURES SECTION */}
        <section className="py-20 md:py-28">

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            <div className="text-center max-w-2xl mx-auto mb-14">

              <span className="text-green-600 text-sm font-bold uppercase tracking-widest">
                Why LessonVault?
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2854] mt-4">
                A Smarter Way to Access Learning Materials
              </h2>

              <p className="text-slate-500 leading-7 mt-5">
                Everything is designed to make educational resources
                easier to organize, access and use while maintaining
                appropriate access restrictions.
              </p>

            </div>

            <div className="grid md:grid-cols-3 gap-7">

              {features.map((feature, index) => (

                <div
                  key={index}
                  className="group p-8 rounded-2xl border border-slate-100 bg-white hover:shadow-xl hover:shadow-blue-900/5 hover:-translate-y-2 transition-all duration-300"
                >

                  <div className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center mb-7 group-hover:scale-110 transition-transform`}>
                    <FontAwesomeIcon
                      icon={feature.icon}
                      className={`${feature.color} text-2xl`}
                    />
                  </div>

                  <h3 className="text-xl font-bold text-[#0B2854] mb-4">
                    {feature.title}
                  </h3>

                  <p className="text-slate-500 leading-7 text-sm">
                    {feature.description}
                  </p>

                </div>

              ))}

            </div>

          </div>
        </section>


        {/* HOW IT WORKS */}
        <section
          id="how-it-works"
          className="py-20 md:py-28 bg-[#F6F9FD]"
        >

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            <div className="text-center max-w-2xl mx-auto mb-16">

              <span className="text-green-600 text-sm font-bold uppercase tracking-widest">
                Simple & Convenient
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2854] mt-4">
                How to Get Started
              </h2>

              <p className="text-slate-500 mt-5 leading-7">
                Accessing your learning resources on LessonVault is
                straightforward. Just follow these three steps.
              </p>

            </div>

            <div className="grid md:grid-cols-3 gap-10 relative">

              {steps.map((step, index) => (

                <div
                  key={index}
                  className="relative bg-white rounded-2xl p-8 shadow-sm border border-slate-100 text-center"
                >

                  <div className="text-green-600 text-xs font-extrabold tracking-widest mb-5">
                    STEP {step.number}
                  </div>

                  <div className="w-16 h-16 mx-auto bg-[#0B2854] rounded-2xl flex items-center justify-center shadow-lg shadow-blue-900/10 mb-6">
                    <FontAwesomeIcon
                      icon={step.icon}
                      className="text-green-400 text-2xl"
                    />
                  </div>

                  <h3 className="text-xl font-bold text-[#0B2854] mb-4">
                    {step.title}
                  </h3>

                  <p className="text-slate-500 text-sm leading-7">
                    {step.description}
                  </p>

                </div>

              ))}

            </div>

          </div>
        </section>


        {/* TEACHERS SECTION */}
        <section className="py-20 md:py-24">

          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">

            <div className="bg-[#0B2854] rounded-[30px] overflow-hidden relative">

              <div className="absolute -right-20 -top-32 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"></div>

              <div className="relative grid md:grid-cols-2 gap-10 items-center p-8 sm:p-12 lg:p-16">

                <div>

                  <span className="text-green-400 text-sm font-bold uppercase tracking-widest">
                    Supporting Educators
                  </span>

                  <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-5 leading-tight">
                    Quality Teaching Resources Start Here.
                  </h2>

                  <p className="text-blue-100/80 leading-8 mt-6">
                    LessonVault provides a structured platform for
                    making educational materials available to the
                    pupils who need them. Help create a more organized
                    and accessible learning experience.
                  </p>

                </div>

                <div className="grid grid-cols-2 gap-4">

                  <div className="bg-white/10 border border-white/10 rounded-2xl p-6">
                    <FontAwesomeIcon
                      icon={faCloudArrowUp}
                      className="text-green-400 text-3xl mb-5"
                    />
                    <h3 className="text-white font-bold">
                      Organized Uploads
                    </h3>
                    <p className="text-blue-100/70 text-xs mt-2 leading-6">
                      Keep educational materials structured and accessible.
                    </p>
                  </div>

                  <div className="bg-white/10 border border-white/10 rounded-2xl p-6 mt-8">
                    <FontAwesomeIcon
                      icon={faChalkboardUser}
                      className="text-green-400 text-3xl mb-5"
                    />
                    <h3 className="text-white font-bold">
                      Better Teaching
                    </h3>
                    <p className="text-blue-100/70 text-xs mt-2 leading-6">
                      Support teaching and learning with quality resources.
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </section>


        {/* FINAL CTA */}
        <section className="py-20 bg-white">

          <div className="max-w-4xl mx-auto px-5 text-center">

            <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mx-auto mb-7">
              <FontAwesomeIcon
                icon={faGraduationCap}
                className="text-green-600 text-3xl"
              />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2854] leading-tight">
              Ready to Access Your Learning Materials?
            </h2>

            <p className="text-slate-500 leading-8 mt-5 max-w-2xl mx-auto">
              Sign in with your authorized account and discover the
              educational resources available to you on LessonVault.
            </p>

            <a
              href="/login"
              className="inline-flex items-center justify-center gap-3 mt-9 bg-green-600 hover:bg-green-700 text-white font-bold px-9 py-4 rounded-xl shadow-lg shadow-green-600/20 transition-all duration-300 hover:-translate-y-1"
            >
              Sign In to LessonVault
              <FontAwesomeIcon icon={faArrowRight} />
            </a>

            <p className="text-xs text-slate-400 mt-6 flex items-center justify-center gap-2">
              <FontAwesomeIcon icon={faLock} />
              Access is restricted to authorized users.
            </p>

          </div>

        </section>


        <Footer />

      </div>
    </>
  );
};

export default Home;
