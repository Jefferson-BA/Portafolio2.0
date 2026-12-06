import Image from 'next/image';
import Link from 'next/link';
import { FiArrowUpRight } from 'react-icons/fi';
import type { Project } from '@/types/project';
export default function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="project-card">
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Vista previa de ${project.title}`}
      >
        <div className="project-image">
          <Image
            src={project.image}
            alt={`Vista previa de ${project.title}`}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      </Link>
      <div className="project-card-copy">
        <span className="eyebrow">{project.category}</span>
        <span className="project-status">
          {project.status === 'development' ? 'En desarrollo' : 'Publicado'}
        </span>
        <h2>
          {project.title}
          <FiArrowUpRight />
        </h2>
        <p>{project.description}</p>
        <div className="project-card-actions">
          <Link className="text-link" href={`/projects/${project.slug}`}>
            Vista previa <FiArrowUpRight />
          </Link>
          {project.status === 'published' && project.demoUrl && (
            <a
              className="button button-primary"
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver demo <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
