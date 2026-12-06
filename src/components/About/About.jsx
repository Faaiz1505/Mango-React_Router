import React from "react";
import { Link } from "react-router-dom";
import images from "../../assets/images.png";


function About() {
  return (
    <main className="bg-[#fffaf2] px-2 py-3 sm:py-5 sm:px-5">
      <section className="relative max-w-7xl mx-auto min-h-[600px] overflow-hidden rounded-[2rem] bg-[#fff0d4]">
        {/* Decorative Background */}
        <div className="absolute -right-20 -top-16 w-[450px] h-[450px] bg-orange-300/30 rounded-full blur-3xl"></div>

        <img
          src={images}
          alt=""
          aria-hidden="true"
          className="absolute -right-20 top-1/2 -translate-y-1/2 w-[400px] sm:w-[550px] lg:w-[650px] opacity-20 lg:opacity-30 object-contain pointer-events-none"
        />

        {/* Content */}
        <div className="relative z-10 max-w-4xl px-7 py-16 sm:px-12 sm:py-20 lg:px-16">
          <span className="inline-flex items-center gap-2 bg-white/80 text-orange-700 px-4 py-2 rounded-full text-sm font-bold shadow-sm">
            <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
            The Story Behind Mango
          </span>

          <h1 className="mt-8 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-[#292318]">
            More than an idea.
            <span className="block text-[#e87516]">
              A journey of creativity.
            </span>
          </h1>

          <p className="mt-7 text-gray-700 text-base sm:text-lg leading-8 max-w-2xl">
            Mango is a personal web development project inspired by the beauty,
            colours and personality of the mango fruit. Created as a hands-on
            learning experience, this project gave me the opportunity to explore
            React Router, understand page navigation and build a structured
            React application.
          </p>

          <div className="mt-8 border-l-4 border-orange-500 pl-5 max-w-2xl">
            <p className="text-lg sm:text-xl font-bold text-[#292318]">
              But who's behind it?
            </p>

            <p className="mt-3 text-gray-700 leading-8">
              I'm Faaiz, a Computer Science student, frontend developer and
              graphics designer with a passion for technology and creativity. I
              enjoy turning ideas into functional digital experiences using
              modern technologies. I'm constantly learning, building and pushing
              myself to become a better developer.
            </p>
          </div>

          {/* Technologies */}
          <div className="mt-8 flex flex-wrap gap-2">
            {["React", "React Router", "JavaScript", "Tailwind CSS"].map(
              (tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-white/80 text-orange-800 text-sm font-semibold rounded-full border border-orange-100"
                >
                  {tech}
                </span>
              ),
            )}
          </div>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="bg-[#e87516] hover:bg-[#ca5e0c] text-white px-7 py-3.5 rounded-full font-bold transition duration-300 shadow-lg shadow-orange-200"
            >
              Let's connect →
            </Link>

            <a
              href="https://github.com/Faaiz1505"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-orange-300 text-orange-900 hover:bg-white/70 px-7 py-3.5 rounded-full font-semibold transition duration-300"
            >
              GitHub ↗
            </a>
          </div>

          <p className="mt-10 text-sm font-semibold text-orange-800/70">
            Mango — Inspired by Fatima.
          </p>
        </div>
      </section>
    </main>
  );
}

export default About;
