
import React, { useEffect } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();

  /* const [data, setData] = React.useState([]);
  useEffect(() => {
    fetch("https://api.github.com/users/Faaiz1505")
      .then((response) => response.json())
      .then((data) => {
        (console.log(data), setData(data));
      })
      .catch((error) => console.error("Error fetching data:", error));
  }, []); */

  const stats = [
    {
      label: "Repositories",
      value: data.public_repos,
      icon: "📁",
    },
    {
      label: "Followers",
      value: data.followers,
      icon: "👥",
    },
    {
      label: "Following",
      value: data.following,
      icon: "🤝",
    },
    {
      label: "Account Type",
      value: data.type || "User",
      icon: "⭐",
    },
  ];

  const portfolioUrl = data.blog
    ? data.blog.startsWith("http")
      ? data.blog
      : `https://${data.blog}`
    : null;

  return (
    <main className="min-h-[calc(100svh-76px)] bg-[#fffaf2] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full bg-orange-100 px-4 py-1.5 text-xs font-bold text-orange-700">
            Developer Profile
          </span>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#292318] sm:text-4xl">
            Meet me on
            <span className="text-[#e87516]"> GitHub.</span>
          </h1>

          <p className="mx-auto mt-2 max-w-lg text-sm text-gray-600">
            Explore my coding journey, projects, contributions and
            everything I'm building along the way.
          </p>
        </div>

        {/* Profile Card */}
        <section className="overflow-hidden rounded-3xl border border-orange-100 bg-white shadow-lg shadow-orange-900/5">

          {/* Banner */}
          <div className="relative h-24 overflow-hidden bg-gradient-to-r from-[#292318] via-[#713c17] to-[#e87516] sm:h-28">
            <div className="absolute -right-10 -top-20 h-52 w-52 rounded-full border-[25px] border-white/10" />
            <div className="absolute left-1/2 -bottom-28 h-52 w-52 rounded-full border-[25px] border-white/10" />

            <span className="absolute bottom-4 right-6 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
              GitHub Profile
            </span>
          </div>

          {/* Profile Details */}
          <div className="px-5 pb-6 sm:px-8">

            {/* Avatar and Buttons */}
            <div className="relative z-20 -mt-12 flex flex-col gap-4 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
              <img
                src={data.avatar_url}
                alt={`${data.login}'s GitHub avatar`}
                className="relative z-20 h-24 w-24 rounded-2xl border-4 border-white bg-orange-100 object-contain shadow-lg sm:h-28 sm:w-28"
              />

              <div className="flex flex-wrap gap-2 sm:pb-1">
                <a
                  href={data.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[#292318] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#493b29] sm:text-sm"
                >
                  GitHub ↗
                </a>

                {portfolioUrl && (
                  <a
                    href={portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[#e87516] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#cf610d] sm:text-sm"
                  >
                    Portfolio ↗
                  </a>
                )}
              </div>
            </div>

            {/* Name and Bio */}
            <div className="mt-4">
              <h2 className="text-2xl font-extrabold text-[#292318] sm:text-3xl">
                {data.name || data.login}
              </h2>

              <p className="mt-0.5 text-sm font-semibold text-orange-600">
                @{data.login}
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600">
                {data.bio || "No bio available yet."}
              </p>
            </div>

            {/* Location and Website */}
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500 sm:text-sm">
              {data.location && (
                <span className="flex items-center gap-2">
                  <span>📍</span>
                  {data.location}
                </span>
              )}

              {portfolioUrl && (
                <a
                  href={portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-orange-600"
                >
                  🔗 Portfolio website
                </a>
              )}
            </div>

            {/* Divider */}
            <div className="my-5 border-t border-gray-100" />

            {/* Statistics */}
            <div>
              <h3 className="mb-3 text-lg font-bold text-[#292318]">
                GitHub Overview
              </h3>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-orange-100 bg-[#fffaf2] p-4 transition duration-300 hover:-translate-y-1 hover:shadow-md"
                  >
                    <span className="text-xl">{stat.icon}</span>

                    <p className="mt-2 text-xl font-extrabold capitalize text-[#292318] sm:text-2xl">
                      {stat.value}
                    </p>

                    <p className="mt-1 text-xs font-medium text-gray-500">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Note */}
            <p className="mt-5 text-center text-xs text-gray-400">
              Keep building. Keep learning. Keep creating.
              <span className="font-semibold text-orange-600">
                {" "}One commit at a time.
              </span>
            </p>

          </div>
        </section>
      </div>
    </main>
  );
}

export default Github;

export const githubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/Faaiz1505");

  if (!response.ok) {
    throw new Error("Unable to fetch GitHub profile. Please try again later.");
  }

  return response.json();
};
