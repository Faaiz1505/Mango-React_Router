
import React from "react";

function Contact() {
  return (
    <main className="min-h-screen bg-[#fffaf2] px-5 py-8 sm:py-10">
      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <div className="text-center mb-7">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-2 text-sm font-bold text-orange-700">
            We'd love to hear from you
          </span>

          <h1 className="mt-4 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#292318]">
            Let's start a
            <span className="text-[#e87516]"> conversation.</span>
          </h1>

          <p className="mt-3 max-w-xl mx-auto text-gray-600 leading-7">
            Have a question, an idea, or just want to say hello?
            Feel free to reach out. I'd be glad to hear from you.
          </p>
        </div>

        {/* Contact Content */}
        <section className="grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-orange-900/5 border border-orange-100">

          {/* Contact Information */}
          <div className="relative overflow-hidden bg-[#292318] p-6 sm:p-8 text-white">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl" />

            <div className="relative z-10">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
                Contact information
              </span>

              <h2 className="mt-4 text-3xl sm:text-4xl font-bold leading-tight">
                Let's make something
                <span className="text-orange-400"> happen.</span>
              </h2>

              <p className="mt-3 max-w-sm text-gray-300 leading-7">
                Whether it's a question, feedback, or a potential
                collaboration, my inbox is always open.
              </p>

              <div className="mt-8 space-y-6">

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="mt-1 font-semibold">Lagos, Nigeria</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <a href="tel:+2349040498948" className="mt-1 block font-semibold hover:text-orange-400 transition">
                      +234 904 049 8948
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-400">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-gray-400">Email address</p>
                    <a href="mailto:nafashub755@gmail.com" className="mt-1 block break-all font-semibold hover:text-orange-400 transition">
                      nasirudeenfaaiz755@gmail.com
                    </a>
                  </div>
                </div>

              </div>

              <div className="mt-8 border-t border-white/10 pt-4">
                <p className="text-sm text-gray-400">
                  Mango — Created by NafasHub.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            className="flex flex-col justify-center p-6 sm:p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            <h2 className="text-2xl font-bold text-[#292318]">
              Send a message
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Fill in the details below and let's connect.
            </p>

            <div className="mt-5 space-y-3">

              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Full name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="John Doe"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#fffaf2] px-4 py-3 text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#fffaf2] px-4 py-3 text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label htmlFor="tel" className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Phone number <span className="font-normal text-gray-400">(Optional)</span>
                </label>
                <input
                  type="tel"
                  name="tel"
                  id="tel"
                  placeholder="+234..."
                  className="w-full rounded-xl border border-gray-200 bg-[#fffaf2] px-4 py-3 text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-gray-700">
                  Your message
                </label>
                <textarea
                  name="message"
                  id="message"
                  rows="3"
                  placeholder="Write your message here..."
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-[#fffaf2] px-4 py-3 text-gray-800 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#e87516] px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-500/20 transition duration-300 hover:-translate-y-1 hover:bg-[#cf610d]"
              >
                Send message
                <span aria-hidden="true">→</span>
              </button>

            </div>
          </form>
        </section>
      </div>
    </main>
  );
}

export default Contact;
