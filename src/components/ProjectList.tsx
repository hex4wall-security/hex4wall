import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../types/content';
import { Metadata } from './Metadata';
import { EmptyState } from './StateViews';

interface ProjectListProps {
  projects: ProjectItem[];
  onResetFilter?: () => void;
}

export function ProjectList({ projects, onResetFilter }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <EmptyState
        title="No matching entries in this category"
        description="Select another discipline filter or view all studio builds and methodology studies."
        actionLabel={onResetFilter ? 'Show all work' : undefined}
        onAction={onResetFilter}
      />
    );
  }

  return (
    <div className="border-t border-[#E2E0D8]">
      {projects.map((project, index) => (
        <article
          key={project.id}
          className="group border-b border-[#E2E0D8] transition-colors duration-200 hover:bg-[#FDFCF9]"
        >
          <Link
            to={`/work/${project.slug}`}
            className="py-7 sm:py-8 px-1 sm:px-2 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
          >
            {/* Index & Year */}
            <div className="lg:col-span-2 flex items-center gap-4 font-mono text-xs tabular-nums text-[#6C727D]">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <span aria-hidden="true">/</span>
              <span>{project.year}</span>
            </div>

            {/* Name & Classification */}
            <div className="lg:col-span-4 space-y-1.5">
              <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0047FF]">
                {project.classification}
              </p>
              <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#0E1014] group-hover:text-[#0047FF] transition-colors">
                {project.name}
              </h3>
            </div>

            {/* Summary & Services */}
            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm text-[#4A4F57] leading-relaxed">{project.shortDescription}</p>
              <Metadata items={[project.category, ...project.services]} />
            </div>

            {/* Action icon */}
            <div className="lg:col-span-1 flex lg:justify-end items-center">
              <span className="inline-flex items-center gap-1 text-xs font-mono text-[#0E1014] group-hover:text-[#0047FF] transition-colors">
                <span className="lg:hidden">Read study</span>
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
