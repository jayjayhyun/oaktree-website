
import { Link } from "react-router-dom";
import projects from "../data/Portfolio";

type Project = (typeof projects)[number];

const ProjectCard = ({
  project,
}: {
  project: Project;
}) => {
  const slug = project.name
    .toLowerCase()
    .replace(/\s+/g, "-");

  return (
    <li className="flex">
      <article className="flex w-full flex-col rounded-2xl border border-gray-200 bg-white p-6 text-gray-900 sm:p-8 md:min-h-[26rem]">
        <div className="flex flex-1 flex-col">
          {/* Project status */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1 text-xs font-medium text-gray-700">
              <span className="h-2 w-2 rounded-full bg-green-600" />
              {project.stage}
            </span>
          </div>

          {/* Category */}
          <p className="mt-10 text-sm text-gray-500">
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
                <span className="text-lg font-bold text-green-600">
                  {project.name.charAt(0)}
                </span>
              )}
            </div>

            <h2 className="min-w-0 text-2xl font-bold text-gray-900">
              {project.name}
            </h2>
          </div>

          {/* Tagline */}
          <p className="mt-2 font-medium text-green-700">
            {project.tagline}
          </p>

          {/* Summary */}
          <p className="mt-3 text-sm leading-relaxed text-gray-600 line-clamp-3">
            {project.summary}
          </p>

          {/* Actions */}
          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <Link
              to={`/projects/${slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-900 hover:bg-gray-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            >
              Read more

              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path
                  d="M7 4l6 6-6 6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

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

const Portfolio = () => {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard
          key={project.name}
          project={project}
        />
      ))}
    </ul>
  );
};

export default Portfolio;
