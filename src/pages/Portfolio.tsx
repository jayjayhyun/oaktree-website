import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import projects from "../components/Portfolio";
import WorldMap from "../components/WorldMap";
import OaksJourney from "../components/OaksJourney";

type Project = (typeof projects)[number];

const ProjectCard = ({
  project,
  index,
  open,
  onToggle,
}: {
  project: Project;
  index: number;
  open: boolean;
  onToggle: () => void;
}) => {
  return (
    <li className="flex">
      <article className="flex w-full flex-col rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 sm:p-8 md:min-h-[26rem]">
        <div className="relative flex flex-1 flex-col">
          {/* Project number and status */}
          <div className="flex items-center justify-between">

            <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-700">
              <span className="h-2 w-2 rounded-full bg-green-600" />
              {project.stage}
            </span>
          </div>

          {/* Category */}
          <p
            className={`mt-10 text-sm text-gray-500 ${
              open ? "" : "truncate"
            }`}
          >
            {project.category}
          </p>

          {/* Logo and project name */}
          <div className="mt-1 flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white">
              {project.logo ? (
                <img
                  src={project.logo}
                  alt={`${project.name} logo`}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="text-lg font-bold text-green-600"
                >
                  {project.name.charAt(0)}
                </span>
              )}
            </div>

            <h2
              className={`min-w-0 text-2xl font-bold text-gray-900 ${
                open ? "" : "line-clamp-2"
              }`}
            >
              {project.name}
            </h2>
          </div>

          {/* Tagline */}
          <p
            className={`mt-2 font-medium text-green-700 ${
              open ? "" : "line-clamp-3"
            }`}
          >
            {project.tagline}
          </p>

          {/* Summary */}
          <p
            className={`mt-3 text-sm leading-relaxed text-gray-600 ${
              open ? "" : "line-clamp-3"
            }`}
          >
            {project.summary}
          </p>

          {/* Expandable details */}
          <div
            id={`details-${index}`}
            aria-hidden={!open}
            className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${
              open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <p className="mt-5 border-t border-gray-200 pt-4 text-sm leading-relaxed text-gray-600">
                {project.details}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <button
              type="button"
              aria-expanded={open}
              aria-controls={`details-${index}`}
              onClick={onToggle}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-900 hover:bg-gray-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            >
              {open ? "Show less" : "Read more"}

              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`h-4 w-4 transition-transform duration-200 ${
                  open ? "rotate-45" : ""
                }`}
              >
                <path
                  d="M10 4v12M4 10h12"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              Visit site

              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="h-4 w-4"
              >
                <path
                  d="M8 5H5.5A1.5 1.5 0 0 0 4 6.5v8A1.5 1.5 0 0 0 5.5 16h8a1.5 1.5 0 0 0 1.5-1.5V12M11 4h5v5M16 4l-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span className="sr-only">
                (opens in a new tab)
              </span>
            </a>
          </div>
        </div>
      </article>
    </li>
  );
};


/* ================= the page ================= */
const Portfolio = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Banner */}
      <section className="relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-green-600">‘Featured Oaks’</span>
          </h1>
          <h1 className="text-4xl md:text-4xl font-bold mb-6">
            <span className="text-gray-900">From seeds to forests</span>
          </h1>
        </div>
      </section>
      <section className=" pb-20 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="mt-32 grid items-start gap-6 md:grid-cols-3">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.name}
                project={project}
                index={index}
                open={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </ul>
        </div>
      </section>
      {/* Oak */}
      <OaksJourney />
      {/* World map */}
      <WorldMap />
      {/* Portfolio Projects */}
    </div>
  );
};

export default Portfolio;