import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import projects from "../data/Portfolio";
import WorldMap from "../components/WorldMap";
import OaksJourney from "../components/OaksJourney";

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
        <div className="relative flex flex-1 flex-col">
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
          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
            {project.summary}
          </p>

          {/* Actions */}
          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <Link
              to={`/portfolio/${slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 transition-colors hover:border-gray-900 hover:bg-gray-900 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
            >
              Read more
              <span aria-hidden="true">→</span>
            </Link>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              Visit site ↗
            </a>
          </div>
        </div>
      </article>
    </li>
  );
};

/* ================= The page ================= */

const Portfolio = () => {
  const { slug } = useParams();

  const project = slug
    ? projects.find(
        (item) =>
          item.name.toLowerCase().replace(/\s+/g, "-") === slug
      )
    : null;

  // Project details view
  if (slug) {
    if (!project) {
      return (
        <main className="mx-auto max-w-4xl px-6 py-12">
          <h1 className="text-2xl font-bold text-gray-900">
            Project not found
          </h1>

          <Link
            to="/portfolio"
            className="mt-4 inline-block text-green-700 hover:underline"
          >
            ← Back to portfolio
          </Link>
        </main>
      );
    }

    return (
      <main className="mx-auto max-w-4xl px-6 py-12 sm:px-8">
        <Link
          to="/portfolio"
          className="text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          ← Back to portfolio
        </Link>

        <div className="mt-10">
          <p className="text-sm text-gray-500">
            {project.category}
          </p>

          <div className="mt-3 flex items-center gap-4">
            {project.logo && (
              <img
                src={project.logo}
                alt={`${project.name} logo`}
                className="h-16 w-16 rounded-xl border border-gray-200 object-contain"
              />
            )}

            <h1 className="text-4xl font-bold text-gray-900">
              {project.name}
            </h1>
          </div>

          <p className="mt-4 text-xl font-medium text-green-700">
            {project.tagline}
          </p>

          <p className="mt-6 leading-relaxed text-gray-600">
            {project.summary}
          </p>

        {/* Project images - only visible on the detail page */}
        {project.images && project.images.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              Project Gallery
            </h2>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {project.images.map((image, index) => (
                <img
                  key={image}
                  src={image}
                  alt={`${project.name} screenshot ${index + 1}`}
                  loading="lazy"
                  className="h-256 w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          </section>
        )}

        {/* About the project */}
        <section className="mt-10 border-t border-gray-200 pt-6">
          <h2 className="text-2xl font-bold text-gray-900">
            About the project
          </h2>

          <p className="mt-4 whitespace-pre-line leading-relaxed text-gray-600">
            {project.details}
          </p>
        </section>


          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full bg-gray-900 px-5 py-3 text-sm font-semibold text-white hover:bg-gray-700"
          >
            Visit project website ↗
          </a>
        </div>
      </main>
    );
  }

  // Portfolio list view
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Banner */}
      <section className="relative z-20">
        <div className="mx-auto max-w-7xl px-4 pt-20 text-center sm:px-6 lg:px-8">
          <h1 className="mb-6 text-5xl font-bold md:text-6xl">
            <span className="text-green-600">
              ‘Featured Oaks’
            </span>
          </h1>

          <h2 className="mb-6 text-4xl font-bold text-gray-900">
            From seeds to forests
          </h2>
        </div>
      </section>

      {/* Project cards */}
      <section className="relative z-20 pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="mt-32 grid items-start gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.name}
                project={project}
              />
            ))}
          </ul>
        </div>
      </section>

      {/* Oaks Journey */}
      <OaksJourney />

      {/* World Map */}
      <WorldMap />
    </div>
  );
};

export default Portfolio;
