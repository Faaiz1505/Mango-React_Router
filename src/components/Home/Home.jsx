import React from "react";
import { Link } from "react-router-dom";
import images from "../../assets/images.png";


function Home() {
  return (
    <main className="bg-[#fffaf2] text-[#292318]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#fff0d4]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 items-center gap-12">
            {/* Hero Content */}
            <div className="space-y-7 text-center lg:text-left">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-orange-700 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                Naturally delightful. Simply Mango.
              </span>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
                Taste the
                <span className="block text-[#e87516]">Sunshine.</span>
              </h1>

              <p className="text-gray-600 text-base sm:text-lg leading-relaxed max-w-lg mx-auto lg:mx-0">
                Discover the beauty of mangoes — a little sweetness, a burst of
                freshness, and a whole lot of goodness. Welcome to a world
                inspired by nature.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 bg-[#e87516] hover:bg-[#ca5e0c] text-white px-7 py-3.5 rounded-full font-semibold transition duration-300 shadow-lg shadow-orange-200"
                >
                  Discover Mango
                  <span>→</span>
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center border border-orange-300 text-orange-800 hover:bg-orange-100 px-7 py-3.5 rounded-full font-semibold transition duration-300"
                >
                  Get in touch
                </Link>
              </div>

              <p className="text-sm text-gray-500 pt-3">
                A brand born from a love for nature and freshness.
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative flex justify-center items-center">
              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-[#ffc75e] rounded-full blur-[2px] opacity-60"></div>

              <div className="relative z-10">
                <img
                  src={images}
                  alt="Mango brand logo"
                  className="w-72 sm:w-76 lg:w-[380px] drop-shadow-2xl hover:scale-105 transition duration-500"
                />
              </div>

              <div className="absolute bottom-0 right-0 lg:right-20 lg:bottom-10 bg-white/80 backdrop-blur-md rounded-2xl p-4 shadow-lg rotate-3">
                <p className="text-xs text-gray-500 font-medium">
                  Made with passion
                </p>
                <p className="text-lg font-bold text-orange-700">
                  Inspired by Fatima
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1553279768-865429fa0078?w=900"
              alt="Fresh ripe mangoes"
              className="w-full h-[350px] sm:h-[450px] object-cover rounded-[2rem] shadow-xl"
            />

            <div className="absolute -bottom-5 -right-3 sm:-right-5 bg-[#e87516] text-white p-5 sm:p-7 rounded-2xl shadow-xl">
              <p className="text-3xl font-extrabold">100%</p>
              <p className="text-sm font-medium">Mango inspired</p>
            </div>
          </div>

          <div className="space-y-6 md:pl-6">
            <span className="text-orange-600 uppercase tracking-[0.2em] text-sm font-bold">
              The Mango Experience
            </span>

            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
              More than a fruit.
              <span className="block text-[#e87516]">It's a feeling.</span>
            </h2>

            <p className="text-gray-600 leading-8">
              Mango represents freshness, happiness, and the simple pleasures of
              life. We bring these qualities together to create a brand that
              celebrates everything beautiful about this tropical delight.
            </p>

            <p className="text-gray-600 leading-8">
              From its vibrant colours to its naturally sweet personality, every
              part of Mango tells a story worth experiencing.
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-orange-700 font-bold hover:gap-4 transition-all duration-300"
            >
              Our story <span>→</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
