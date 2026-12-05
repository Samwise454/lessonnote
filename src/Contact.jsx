
import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faEnvelope,
  faPhone,
  faLocationDot,
  faPaperPlane,
  faArrowRight,
  faClock,
  faHeadset,
  faMessage,
  faCircleCheck,
  faBookOpen
} from '@fortawesome/free-solid-svg-icons';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { toast } from 'react-toastify';

const Contact = () => {
  // Replace these with your official LessonVault contact details.
  const WHATSAPP_NUMBER = '2348101802021'; // International format, without +
  const CONTACT_EMAIL = 'support@lessonvault.com';

  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    subject: '',
    message: ''
  });

  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullname.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.warning('Please complete all fields before submitting.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.warning('Please enter a valid email address.');
      return;
    }

    if (WHATSAPP_NUMBER.includes('X')) {
      toast.error('Please configure the official LessonVault WhatsApp number.');
      return;
    }

    setSending(true);

    const whatsappMessage = `
Hello LessonVault,

I would like to make an enquiry.

Name: ${formData.fullname}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
    `.trim();

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    toast.success('Your WhatsApp message is ready to send.');

    setFormData({
      fullname: '',
      email: '',
      subject: '',
      message: ''
    });

    setSending(false);
  };

  const contactMethods = [
    {
      icon: faWhatsapp,
      title: 'WhatsApp',
      description: 'Chat with us directly on WhatsApp.',
      action: 'Start a Conversation',
      link: WHATSAPP_NUMBER.includes('X')
        ? null
        : `https://wa.me/${WHATSAPP_NUMBER}`,
      color: 'text-green-600',
      bg: 'bg-green-50'
    },
    {
      icon: faEnvelope,
      title: 'Email Support',
      description: 'Send us an email for enquiries and support.',
      action: CONTACT_EMAIL,
      link: `mailto:${CONTACT_EMAIL}`,
      color: 'text-blue-600',
      bg: 'bg-blue-50'
    }
  ];

  return (
    <div className="bg-[#F6F9FD] text-slate-700 overflow-hidden">

      {/* HERO SECTION */}
      <section className="bg-[#0B2854] text-white relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-24 -right-20 w-96 h-96 rounded-full border-[40px] border-white" />
          <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full border-[40px] border-emerald-400" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-24 text-center">
          <div className="animate__animated animate__fadeInUp">

            <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-emerald-300 text-sm font-semibold px-4 py-2 rounded-full mb-6">
              <FontAwesomeIcon icon={faMessage} />
              We're Here to Help
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
              Let's Talk About
              <span className="block text-emerald-400">Your Learning Needs.</span>
            </h1>

            <p className="text-slate-200 text-base sm:text-lg leading-8 max-w-2xl mx-auto">
              Have a question, need assistance or want to learn more about
              LessonVault? We'd love to hear from you.
            </p>

          </div>
        </div>
      </section>

      {/* CONTACT INTRO */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 md:pt-20">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs">
            Get in Touch
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B2854] mt-3 mb-4">
            How Can We Help You?
          </h2>

          <p className="text-slate-500 leading-7">
            Whether you're a teacher, pupil, parent or school administrator,
            our team is available to assist with your questions and enquiries.
          </p>
        </div>
      </section>

      {/* CONTACT METHODS */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">

          {contactMethods.map((method, index) => (
            <div
              key={index}
              className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-xl ${method.bg} ${method.color} flex items-center justify-center text-2xl mb-5`}>
                <FontAwesomeIcon icon={method.icon} />
              </div>

              <h3 className="text-xl font-bold text-[#0B2854] mb-2">
                {method.title}
              </h3>

              <p className="text-sm text-slate-500 leading-6 mb-5">
                {method.description}
              </p>

              {method.link ? (
                <a
                  href={method.link}
                  target={method.title === 'WhatsApp' ? '_blank' : undefined}
                  rel={method.title === 'WhatsApp' ? 'noopener noreferrer' : undefined}
                  className={`inline-flex items-center gap-2 font-bold text-sm ${method.color} hover:gap-3 transition-all`}
                >
                  {method.action}
                  <FontAwesomeIcon icon={faArrowRight} />
                </a>
              ) : (
                <span className="text-sm text-slate-400">
                  Add your WhatsApp number to activate
                </span>
              )}
            </div>
          ))}

        </div>
      </section>

      {/* CONTACT FORM AND INFORMATION */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20">
        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* FORM */}
          <div className="lg:col-span-3 bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-9 animate__animated animate__fadeInLeft">

            <div className="mb-8">
              <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs">
                Send Us a Message
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2854] mt-3 mb-3">
                We'd Love to Hear From You
              </h2>

              <p className="text-sm text-slate-500 leading-6">
                Fill out the form below. Your message will be prepared in
                WhatsApp so you can send it directly to our team.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              <div className="grid sm:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="fullname"
                    value={formData.fullname}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="input input-bordered w-full bg-[#F8FAFC] text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="input input-bordered w-full bg-[#F8FAFC] text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
                    required
                  />
                </div>

              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject
                </label>

                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="select select-bordered w-full bg-[#F8FAFC] text-slate-800 focus:border-emerald-500 focus:outline-none"
                  required
                >
                  <option value="" disabled>
                    Select an enquiry subject
                  </option>
                  <option value="General Enquiry">General Enquiry</option>
                  <option value="Account Registration">Account Registration</option>
                  <option value="Login or Access Issues">Login or Access Issues</option>
                  <option value="Access Code Issues">Access Code Issues</option>
                  <option value="Learning Materials">Learning Materials</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="School Partnership">School Partnership</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Your Message
                </label>

                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="6"
                  placeholder="Tell us how we can help you..."
                  className="textarea textarea-bordered w-full bg-[#F8FAFC] text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn w-full sm:w-auto bg-[#0B2854] hover:bg-[#123B70] text-white border-none rounded-lg px-8"
              >
                <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
                Send via WhatsApp
                <FontAwesomeIcon icon={faArrowRight} />
              </button>

              <p className="text-xs text-slate-400">
                <FontAwesomeIcon icon={faCircleCheck} className="text-emerald-500 mr-1" />
                WhatsApp will open with your message ready to send.
              </p>

            </form>
          </div>

          {/* SIDE INFORMATION */}
          <div className="lg:col-span-2 space-y-6 animate__animated animate__fadeInRight">

            <div className="bg-[#0B2854] rounded-3xl p-7 sm:p-8 text-white relative overflow-hidden">
              <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full border-[25px] border-white/5" />

              <div className="relative">
                <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-xl flex items-center justify-center text-2xl mb-6">
                  <FontAwesomeIcon icon={faHeadset} />
                </div>

                <h3 className="text-2xl font-extrabold mb-3">
                  Need Quick Assistance?
                </h3>

                <p className="text-slate-300 text-sm leading-7 mb-7">
                  For account access, registration problems or other urgent
                  enquiries, WhatsApp is a convenient way to reach us.
                </p>

                {WHATSAPP_NUMBER.includes('X') ? (
                  <p className="text-sm text-emerald-300">
                    Configure the official WhatsApp number to activate this link.
                  </p>
                ) : (
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello LessonVault, I need assistance.')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-emerald-500 hover:bg-emerald-600 text-white border-none rounded-lg px-6"
                  >
                    <FontAwesomeIcon icon={faWhatsapp} className="text-lg" />
                    Chat on WhatsApp
                    <FontAwesomeIcon icon={faArrowRight} />
                  </a>
                )}
              </div>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-7 shadow-sm">
              <h3 className="font-extrabold text-[#0B2854] text-lg mb-6">
                Contact Information
              </h3>

              <div className="space-y-5">

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">Email</p>
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-sm text-slate-500 hover:text-emerald-600 break-all"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                    <FontAwesomeIcon icon={faClock} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">Support</p>
                    <p className="text-sm text-slate-500">
                      Contact us through email or WhatsApp.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 shrink-0 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                    <FontAwesomeIcon icon={faBookOpen} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-700">Platform</p>
                    <p className="text-sm text-slate-500">
                      Quality Resources. Better Teaching.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="bg-white border-t border-slate-100 py-14">
        <div className="max-w-4xl mx-auto px-5 text-center">
          <FontAwesomeIcon
            icon={faBookOpen}
            className="text-emerald-500 text-3xl mb-4"
          />

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2854] mb-3">
            Quality Resources. Better Teaching.
          </h2>

          <p className="text-slate-500 leading-7 mb-6">
            Explore LessonVault and discover a simpler way to access
            educational materials.
          </p>

          <a
            href="/"
            className="inline-flex items-center gap-2 font-bold text-emerald-600 hover:gap-3 transition-all"
          >
            Explore LessonVault
            <FontAwesomeIcon icon={faArrowRight} />
          </a>
        </div>
      </section>

    </div>
  );
};

export default Contact;
