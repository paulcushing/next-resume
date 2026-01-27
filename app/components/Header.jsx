import React from "react";

export default function Header({ name = "Your Name" }) {
  return (
    <header className="py-10 sm:py-12">
      <div className="flex flex-col items-center gap-4 text-center">
        <img
          src="/IMG_8122_sm_sq.jpeg"
          alt={`${name} headshot`}
          className="animate-glow-pulse h-80 w-80 rounded-full object-cover shadow-sm ring-2 ring-iceblue-700/40 sm:h-80 sm:w-80 hover:animate-[ripple_3s_infinite]"
          loading="eager"
          decoding="async"
        />
        <h1 className="text-2xl font-semibold tracking-tight text-iceblue-700 sm:text-6xl">
          {name}
        </h1>

        <nav aria-label="Primary" className="w-full">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-fluid-xl font-semibold text-iceblue-700/80">
            <li>
              <a
                href="#experience"
                className="underline decoration-iceblue-900 underline-offset-4 hover:decoration-iceblue-800 hover:text-iceblue-700"
              >
                Experience
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="underline decoration-iceblue-900 underline-offset-4 hover:decoration-iceblue-800 hover:text-iceblue-700"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/thepaulcushing/"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-iceblue-900 underline-offset-4 hover:decoration-iceblue-800 hover:text-iceblue-700"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/paulcushing"
                target="_blank"
                rel="noreferrer"
                className="underline decoration-iceblue-900 underline-offset-4 hover:decoration-iceblue-800 hover:text-iceblue-700"
              >
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
