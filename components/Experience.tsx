'use client'

import { FaBriefcase, FaCalendarAlt, FaGithub } from 'react-icons/fa'
import Reveal from './Reveal'

export default function Experience() {
  const experiences = [
    {
      company: 'SindhTech Solution',
      role: 'MERN Stack Developer Intern',
      duration: '5 August 2025 – 5 November 2025',
      typeLabel: 'Employment type',
      employmentType: 'On-site Internship',
      details: [
        'JWT Authentication and Authorization',
        'Role-Based Access Control (RBAC), roles and permissions',
        'E-commerce order management and status management',
        'Cash on Delivery (COD) workflows',
        'Admin portal development',
        'AI-assisted coding using GitHub Copilot, OpenAI Codex and ChatGPT prompt engineering',
      ],
      repositories: [],
    },
    {
      company: 'Zaikest',
      role: 'MERN Stack Developer',
      duration: 'January 2026 – May 2026',
      typeLabel: 'Classification',
      employmentType: 'Real-World Client Project',
      details: [
        'Developed a full-stack MERN e-commerce application.',
        'Implemented REST APIs, JWT authentication and authorization.',
        'Developed product management, cart, checkout and order management functionality.',
        'Worked on frontend/backend integration and application deployment.',
      ],
      repositories: [
        {
          label: 'Frontend Source',
          url: 'https://github.com/Naeem-Rehman24/Zaikest.com-frontend-',
        },
      ],
    },
  ]

  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-b from-slate-950/94 via-slate-900/90 to-slate-950/94 text-white backdrop-blur-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center mb-12 sm:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Professional{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-400 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <div className="w-24 h-1 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 mx-auto"></div>
        </Reveal>

        <div className="relative space-y-6 sm:space-y-8">
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-5 top-8 w-px bg-gradient-to-b from-cyan-400 via-violet-500 to-fuchsia-500 sm:left-6"
          />
          {experiences.map((experience, index) => (
            <div
              key={`${experience.company}-${experience.role}`}
              className="relative pl-14 sm:pl-16"
            >
              <div className="absolute left-0 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 via-violet-500 to-fuchsia-500 p-[2px] shadow-lg shadow-violet-500/20 sm:top-7 sm:h-12 sm:w-12">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-slate-950 text-cyan-300">
                  <FaBriefcase aria-hidden="true" className="text-sm sm:text-base" />
                </div>
              </div>

              <Reveal
                delay={index * 0.08}
                className="rounded-2xl bg-gradient-to-br from-cyan-400/60 via-violet-500/40 to-fuchsia-500/50 p-px shadow-xl shadow-slate-950/30"
              >
                <article className="rounded-2xl bg-slate-950/90 p-5 backdrop-blur-sm sm:p-7 lg:p-8">
                  <div className="grid gap-6 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-8">
                    <div>
                      <div>
                        <h3 className="text-xl font-bold text-white sm:text-2xl">
                          {experience.role}
                        </h3>
                        <p className="mt-1 bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-lg font-semibold text-transparent">
                          {experience.company}
                        </p>
                      </div>

                      <div className="mt-5 space-y-3 text-sm text-slate-300 sm:text-base">
                        <p className="flex items-start gap-2.5">
                          <FaCalendarAlt className="mt-1 shrink-0 text-cyan-300" aria-hidden="true" />
                          <span>{experience.duration}</span>
                        </p>
                        <p>
                          <span className="font-medium text-slate-100">{experience.typeLabel}:</span>{' '}
                          {experience.employmentType}
                        </p>
                      </div>

                      {experience.repositories.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-3">
                          {experience.repositories.map((repository) => (
                            <a
                              key={repository.url}
                              href={repository.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-lg border border-slate-600 bg-slate-900/70 px-4 py-2 text-sm font-medium text-slate-100 transition-colors duration-150 hover:border-cyan-300 hover:text-cyan-300"
                            >
                              <FaGithub aria-hidden="true" />
                              {repository.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    <ul className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2 sm:text-base lg:grid-cols-1">
                      {experience.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gradient-to-br from-cyan-300 to-violet-400"></span>
                          <span className="leading-relaxed">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
