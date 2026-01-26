"use client";

import React from "react";
import Header from "./Header";
import StrengthsModal from "./StrengthsModal";

const projects = [
  {
    title: "QuietSignup.com",
    description:
      "A Next.js app for accepting simple, privacy-focused group signups.",
    stack: ["Next.js", "React", "PostgreSQL"],
    link: "https://www.quietsignup.com"
  },
  {
    title: "ABCL.ink",
    description:
      "A split link URL shortener that routes visitors based on funnel conversion statistics.",
    stack: ["Laravel", "MySQL", "APIs"],
    link: "https://www.abcl.ink"
  },
  {
    title: "ShouldIBurn.com",
    description:
      "A web app that helps users decide whether it's safe to burn yard waste based on local weather conditions.",
    stack: ["Next.js", "Weather API", "Serverless"],
    link: "https://www.shouldiburn.com"
  }
];

const experiments = [
  {
    title: "PaulCushing.dev",
    note: "A technical blog built on Jekyll and run on GitHub Pages."
  },
  {
    title: "Wordle Wizard",
    note: "An application that helps you solve daily Wordle puzzles."
  },
  {
    title: "WhatGodSaysAbout.me",
    note: "A PWA that personalizes verses reminding the user of their value."
  }
];

const highlights = [
  "Design-led web apps with strong narrative flow.",
  "Fast builds with thoughtful component ergonomics.",
  "Data-rich dashboards that stay elegant under pressure."
];

const experience = [
  {
    title: "Software Development Engineer",
    company: "ClickBank",
    location: "Boise, ID",
    dates: "2017 - 2026",
    bullets: [
      "Led major rebuilds of customer-facing applications using React, Next.js, GraphQL, and Apollo, improving maintainability and development velocity",
      "Worked across Java and Node.js microservices in a Kubernetes-based AWS environment supporting high-traffic, revenue-critical systems",
      "Operated as on-call DevOps support, diagnosing and resolving production issues in distributed systems",
      "Integrated internal platforms with third-party services including Zapier, Slack, and marketing automation tools",
      "Collaborated closely with product, marketing, and operations teams to ship reliable features end-to-end"
    ]
  },
  {
    title: "Web Developer",
    company: "CapEd Credit Union",
    location: "Meridian, ID",
    dates: "2014 - 2017",
    bullets: [
      "Built and maintained multiple public-facing websites supporting a regional credit union and nonprofit initiatives",
      "Designed and developed an internal loan management system that saved the organization over $75,000 annually",
      "Built a school credit-card management platform that drove millions in account acquisitions within months",
      "Worked directly with non-technical stakeholders to translate business needs into reliable software solutions"
    ]
  }
];

export default function App() {
  const [openStrength, setOpenStrength] = React.useState(null);

  const strengths = {
    learner: {
      key: "learner",
      label: "Learner",
      summary:
        "In CliftonStrengths, Learner is a theme about the joy of learning and continuous improvement. The process of getting better can be as motivating as the outcome.",
      signals: [
        "Quickly gets up to speed on new tools, domains, and systems",
        "Enjoys digging into documentation, patterns, and best practices",
        "Builds repeatable knowledge (notes, checklists, playbooks)",
        "Keeps improving systems after the initial delivery"
      ]
    },
    ideator: {
      key: "ideator",
      label: "Ideator (Ideation)",
      summary:
        "CliftonStrengths calls this theme Ideation. It's about generating new ideas, making unexpected connections, and seeing interesting possibilities.",
      signals: [
        "Connects dots between product, users, and technical options",
        "Generates multiple solutions before committing to one",
        "Enjoys brainstorming architecture and UX approaches",
        "Finds simpler or more elegant paths through complexity"
      ],
      note:
        'I use "Ideator" here as shorthand for the CliftonStrengths "Ideation" theme.'
    },
    strategist: {
      key: "strategist",
      label: "Strategist (Strategic)",
      summary:
        "CliftonStrengths calls this theme Strategic. It's about recognizing patterns, weighing tradeoffs, and choosing a path forward with clarity.",
      signals: [
        "Identifies the highest-leverage work and sequences it well",
        "Anticipates risks and plans practical mitigations",
        "Balances short-term delivery with long-term maintainability",
        "Clarifies goals and constraints before building"
      ],
      note:
        'I use "Strategist" here as shorthand for the CliftonStrengths "Strategic" theme.'
    }
  };

  return (
    <div
      id="top"
      className="relative isolate min-h-screen overflow-hidden bg-charcoal text-iceblue-700"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0"
      >
        <img
          src="/topgridpattern.png"
          alt=""
          className="w-full select-none"
          loading="eager"
          decoding="async"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
      >
        <img
          src="/bottomgridpattern.png"
          alt=""
          className="w-full select-none"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-16 sm:px-8">
        <Header name="Paul Cushing" />

        <header className="flex flex-col gap-12 pt-4">
          <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-semibold leading-tight text-iceblue-200 sm:text-6xl">
              <span className="sr-only">CliftonStrengths themes:</span>
              <button
                type="button"
                onClick={() => setOpenStrength(strengths.learner)}
                className="underline decoration-iceblue-700/60 underline-offset-8 transition hover:decoration-iceblue-700 hover:text-iceblue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-iceblue-500 hover:cursor-pointer"
              >
                Learner
              </button>
              <span className="px-3 text-iceblue-800/50">-</span>
              <button
                type="button"
                onClick={() => setOpenStrength(strengths.ideator)}
                className="underline decoration-iceblue-700/60 underline-offset-8 transition hover:decoration-iceblue-700 hover:text-iceblue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-iceblue-500 hover:cursor-pointer"
              >
                Ideator
              </button>
              <span className="px-3 text-iceblue-800/50">-</span>
              <button
                type="button"
                onClick={() => setOpenStrength(strengths.strategist)}
                className="underline decoration-iceblue-700/60 underline-offset-8 transition hover:decoration-iceblue-700 hover:text-iceblue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-iceblue-500 hover:cursor-pointer"
              >
                Strategist
              </button>
            </h1>
            <p className="max-w-6xl text-fluid-lg text-iceblue-100">
              I'm a software engineer who enjoys building web projects that help people. I like working close to the problem - figuring out what's confusing, slow, or broken, and then making it simpler and more useful. Most of my work lives on the web, where I've built and maintained backend systems, user-facing tools, and marketing-driven platforms with an eye toward clarity, reliability, and long-term maintainability. I care about writing good code, but I care just as much about whether what I'm building makes life easier for someone on the other side of the screen. I'm drawn to thoughtful teams, meaningful products, and work that values integrity over hype.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                className="inline-flex items-center gap-2 rounded-full border border-iceblue-400 px-6 py-3 text-sm font-semibold text-iceblue-700 transition hover:border-iceblue-600"
                href="/PaulCushing-SeniorSoftwareEngineer.pdf"
                download
              >
                Download Resume
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 3v10" />
                  <path d="m7 12 5 5 5-5" />
                  <path d="M5 21h14" />
                </svg>
              </a>
              <a
                className="rounded-full border border-iceblue-400 px-6 py-3 text-sm font-semibold text-iceblue-700 transition hover:border-iceblue-600"
                href="#contact"
              >
                Contact
              </a>
            </div>
          </div>
        </header>

        <section id="experience" className="mt-20">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-iceblue-400">
                Experience
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-iceblue-700/80">
                Professional experience
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {experience.map((role) => (
              <article
                key={`${role.company}-${role.title}-${role.dates}`}
                className="rounded-3xl border border-stone-200 bg-white/80 p-8 shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="text-xl font-semibold text-stone-900">
                    {role.title}
                  </h3>
                  <p className="text-sm font-semibold text-stone-700">
                    {role.company} - {role.location}
                  </p>
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
                    {role.dates}
                  </p>
                </div>

                <ul className="mt-6 list-disc space-y-3 pl-5 text-sm text-stone-600">
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="mt-20">
          <div className="flex items-center justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-iceblue-400">
                Selected Work
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-iceblue-700/80">
                Featured projects
              </h2>
            </div>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex h-full flex-col justify-between rounded-3xl border border-stone-200 bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.06)]"
              >
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-stone-900">
                    {project.title}
                  </h3>
                  <p className="text-sm text-stone-600">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-stone-100 px-3 py-1 text-xs font-semibold text-stone-500"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
                <a
                  className="mt-6 text-sm font-semibold text-stone-800 underline decoration-stone-300 underline-offset-4"
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Check it out
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-iceblue-200 bg-stone-900 px-8 py-10 text-stone-100">
            <p className="text-xs uppercase tracking-[0.4em] text-iceblue-400">
              Experiments
            </p>
            <h2 className="mt-4 text-3xl font-semibold text-iceblue-700/80">
              Small explorations with big ideas.
            </h2>
            <p className="mt-4 text-sm text-iceblue-100">
              These are the fast, playful builds that keep the craft sharp:
              some more useful than others. (the list grows on{" "}
              <a className="underline" href="https://github.com/paulcushing">
                GitHub
              </a>
              )
            </p>
            <ul className="mt-8 space-y-5 text-sm">
              {experiments.map((item) => (
                <li key={item.title} className="border-b border-iceblue-900 pb-5">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-iceblue-100">{item.note}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-6 rounded-3xl border border-iceblue-200 bg-white p-8">
            <p className="text-xs uppercase tracking-[0.4em] text-charcoal-800">
              About
            </p>
            <h2 className="text-3xl font-semibold text-charcoal-900">
              Learning, architecting, and building with purpose.
            </h2>
            <p className="text-sm text-charcoal-900">
              I'm interested in working with people who care about what they're
              building and why it matters. I enjoy collaborating, learning
              together, and contributing in ways that make the work - and the
              world - better than it would be otherwise.
            </p>
            <div className="rounded-2xl border border-dashed border-iceblue-300 p-5 text-sm text-iceblue-500">
              Currently available for new projects and opportunities.
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="mt-20 flex flex-col gap-6 rounded-3xl border border-iceblue-200 bg-white px-8 py-10 text-iceblue-900"
        >
          <p className="text-xs uppercase tracking-[0.4em] text-charcoal-900">
            Contact
          </p>
          <h2 className="text-3xl font-semibold">
            Let's talk about tech. Or life. Or both.
          </h2>
          <p className="max-w-2xl text-sm text-charcoal-800">
            I'm always open to connecting with fellow engineers, designers,
            and curious minds. Whether you have a project in mind, want to
            discuss a potential role, or just feel like saying hello, drop me a
            line!
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <a
              className="rounded-full bg-stone-900 px-6 py-3 text-stone-50 transition hover:-translate-y-0.5 hover:bg-stone-800"
              href="mailto:pcushing@gmail.com"
            >
              pcushing@gmail.com
            </a>
            <a
              className="rounded-full border border-stone-300 px-6 py-3 text-stone-700"
              href="https://www.linkedin.com/in/thepaulcushing/"
            >
              LinkedIn
            </a>
            <a
              className="rounded-full border border-stone-300 px-6 py-3 text-stone-700"
              href="https://github.com/paulcushing"
            >
              GitHub
            </a>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-6 py-3 text-stone-700"
              href="/PaulCushing-SeniorSoftwareEngineer.pdf"
              download
            >
              Download Resume
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3v10" />
                <path d="m7 12 5 5 5-5" />
                <path d="M5 21h14" />
              </svg>
            </a>
          </div>
        </section>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.3em] text-stone-400">
          <span>Portfolio - Rails + React</span>
          <span>{new Date().getFullYear()}</span>
        </footer>
      </div>

      <StrengthsModal
        open={Boolean(openStrength)}
        strength={openStrength}
        onClose={() => setOpenStrength(null)}
      />
    </div>
  );
}
