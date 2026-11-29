import React from "react";
import { Link } from "react-router-dom";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <section id="experience" className="pt-10 pb-16 px-6 bg-white relative">
      <div className="max-w-7xl mx-auto z-10 relative">
        <div className="mb-10">
          <p className="text-brand-primary font-bold text-sm tracking-wider uppercase mb-2">
            Work Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-brand-dark">
            Where I&apos;m Building Experience
          </h2>
        </div>

        <ol className="relative border-l-2 border-gray-100 ml-3 space-y-8">
          {experience.map((job) => (
            <li key={`${job.company}-${job.date}`} className="pl-8 relative">
              {/* Timeline marker */}
              <span
                className="absolute -left-[9px] top-8 w-4 h-4 rounded-full bg-brand-primary ring-4 ring-white"
                aria-hidden="true"
              ></span>

              <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-brand-dark">
                      {job.role}
                    </h3>
                    <p className="text-brand-primary font-semibold text-sm mt-1">
                      {job.company}
                    </p>
                    <p className="flex items-center gap-1.5 text-xs text-gray-400 font-semibold uppercase tracking-wider mt-2">
                      <svg
                        className="w-3.5 h-3.5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                      {job.location}
                    </p>
                  </div>
                  <span className="inline-block self-start shrink-0 px-3 py-1 bg-gray-50 text-gray-500 rounded-lg text-sm font-semibold border border-gray-100">
                    {job.date}
                  </span>
                </div>

                <ul className="space-y-2 mb-5">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-gray-500 text-sm leading-relaxed"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0"
                        aria-hidden="true"
                      ></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs font-semibold text-brand-dark bg-gray-50 border border-gray-100 rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  <Link
                    to="/about"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:underline"
                  >
                    Full background
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
