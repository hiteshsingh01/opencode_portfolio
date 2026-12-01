import { profile } from '@/lib/data';
import SectionHeading from './SectionHeading';

const pipelineSteps = [
  'Commit / PR',
  'Build & Test',
  'SonarQube Quality Gate',
  'Versioned Artifact',
  'Dev',
  'Approval',
  'Staging',
  'Approval',
  'Production',
];

const selectedProjects = [
  {
    title: '3D Portfolio',
    description:
      'Interactive 3D developer portfolio built with JavaScript and deployed on Netlify.',
    tags: ['JavaScript', '3D Web', 'Portfolio'],
    github: 'https://github.com/hiteshsingh01/3d_portfolio',
    live: 'https://hiteshsingh01.netlify.app',
  },
  {
    title: 'Node Todo CI/CD',
    description:
      'Node.js todo application used to practice CI/CD workflows and automated delivery concepts.',
    tags: ['Node.js', 'EJS', 'CI/CD'],
    github: 'https://github.com/hiteshsingh01/node-todo-cicd',
  },
  {
    title: 'DevOps Project 01',
    description:
      'DevOps-focused project exploring containerized application setup and deployment fundamentals through Docker-based workflows.',
    tags: ['Docker', 'DevOps', 'Containers'],
    github: 'https://github.com/hiteshsingh01/devops_project_01',
  },
  {
    title: 'Kubernetes Starter',
    description:
      'Repository to get started with Kubernetes for containerized application workflows.',
    tags: ['Kubernetes'],
    github: 'https://github.com/hiteshsingh01/kubestarter',
  },
  {
    title: 'AWS Dashboard',
    description:
      'Python-based dashboard for AWS-related information and operational visibility.',
    tags: ['Python', 'AWS', 'Cloud'],
    github: 'https://github.com/hiteshsingh01/AWS_Dashboad',
  },
  {
    title: 'MERN Docker Project',
    description:
      'MERN application workflow explored through Docker-based containerization and deployment.',
    tags: ['JavaScript', 'Docker', 'MERN'],
    github: 'https://github.com/hiteshsingh01/mern-docker-project',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative border-t border-white/10 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="featured_project"
          title="Azure DevOps CI/CD"
          description="Multi-stage Azure DevOps YAML pipeline for Java and Node.js applications with approval gates, artifact versioning, and secure promotion across environments."
        />

        <div className="mt-16 rounded-3xl border border-white/10 bg-white/[0.02] p-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                Featured
              </span>
              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                Azure DevOps CI/CD — Java Finance Application
              </h3>
              <p className="mt-4 text-white/60">
                Automated build to deploy flow with approval gates and artifact versioning. Secure
                configuration via Azure Key Vault and Azure SQL, with controlled promotion across
                multiple environments.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  'Azure DevOps',
                  'YAML',
                  'Java',
                  'Node.js',
                  'SonarQube',
                  'Azure Key Vault',
                  'Azure SQL',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex h-11 items-center justify-center rounded-full border border-white/10 px-5 text-sm text-white transition-colors hover:bg-white/5"
              >
                View on GitHub
              </a>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/40 p-6">
              <h4 className="text-sm font-medium uppercase tracking-wider text-white/60">
                Pipeline Flow
              </h4>
              <ol className="mt-6 space-y-3">
                {pipelineSteps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3 text-sm text-white/80">
                    <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, '0')}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {selectedProjects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-accent/40 hover:bg-white/[0.04]"
            >
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/60">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-4">
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-accent transition-colors hover:text-white"
                  >
                    GitHub →
                  </a>
                ) : null}
                {project.live ? (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    Live Demo →
                  </a>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
