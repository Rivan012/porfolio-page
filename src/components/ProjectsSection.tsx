import { useMemo, useRef, useState } from 'react';
import type { ProjectsStatus } from '../hooks/useProjects';
import { useReveal } from '../hooks/useReveal';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  status: ProjectsStatus;
  errorMessage: string | null;
  onReload: () => void;
}

const CATEGORIES: ProjectCategory[] = ['Semua', 'Sistem Informasi', 'Game'];

export function ProjectsSection({
  projects,
  status,
  errorMessage,
  onReload,
}: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const { ref: sectionRef, revealState } = useReveal<HTMLElement>();

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'Semua' || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const haystack = [
        project.title,
        project.role,
        project.summary,
        project.category,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  }, [projects, selectedCategory, searchQuery]);

  const featuredProject = useMemo(() => {
    if (filteredProjects.length === 0) return null;
    return filteredProjects.find((item) => item.featured) ?? null;
  }, [filteredProjects]);

  const indexProjects = useMemo(() => {
    if (!featuredProject) return filteredProjects;
    return filteredProjects.filter((item) => item.id !== featuredProject.id);
  }, [filteredProjects, featuredProject]);

  function openProjectModal(project: ProjectItem, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setActiveProject(project);
  }

  function closeProjectModal() {
    setActiveProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }

  function resetFilters() {
    setSelectedCategory('Semua');
    setSearchQuery('');
  }

  return (
    <section
      ref={sectionRef}
      data-reveal={revealState}
      id="karya"
      className="section"
      aria-labelledby="heading-karya"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <p className="section-kicker">01 / PROYEK DISELESAIKAN</p>
            <h2 id="heading-karya" className="section-title">
              Proyek dan studi kasus
            </h2>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={onReload}
            disabled={status === 'loading'}
          >
            {status === 'loading' ? 'Memuat ulang...' : 'Muat ulang daftar'}
          </button>
        </div>

        <div className="projects-toolbar">
          <div role="group" aria-label="Filter kategori karya" className="filter-group">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className="filter-tab"
                aria-pressed={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="search-field">
            <label htmlFor="cari-karya" className="search-label">
              Cari judul atau teknologi
            </label>
            <div className="search-input-row">
              <input
                id="cari-karya"
                type="search"
                className="text-input"
                placeholder="Mis. Laravel, Greenfoot, SIPENA..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setSearchQuery('')}
                >
                  Hapus
                </button>
              )}
            </div>
          </div>
        </div>

        {status === 'loading' && (
          <div className="state-box" role="status" aria-live="polite">
            <h3 className="state-box-title">Memuat daftar karya</h3>
            <p className="state-box-text">
              Sedang mengambil data proyek dari berkas public/data/projects.json.
            </p>
          </div>
        )}

        {status === 'error' && (
          <div className="state-box state-box-error" role="alert">
            <h3 className="state-box-title">Gagal memuat daftar karya</h3>
            <p className="state-box-text">
              {errorMessage ?? 'Berkas proyek tidak dapat dibaca saat ini.'}
            </p>
            <button type="button" className="btn btn-secondary" onClick={onReload}>
              Coba muat ulang
            </button>
          </div>
        )}

        {status === 'ready' && filteredProjects.length === 0 && (
          <div className="state-box" role="status">
            <h3 className="state-box-title">
              {projects.length === 0
                ? 'Belum ada data karya yang tersimpan'
                : 'Tidak ada karya yang cocok'}
            </h3>
            <p className="state-box-text">
              {projects.length === 0
                ? 'Tambahkan entri proyek Anda di public/data/projects.json agar tampil di sini.'
                : 'Tidak ditemukan karya untuk kombinasi kategori dan kata kunci yang dipilih.'}
            </p>
            {projects.length === 0 ? (
              <button type="button" className="btn btn-secondary" onClick={onReload}>
                Muat ulang daftar
              </button>
            ) : (
              <button type="button" className="btn btn-secondary" onClick={resetFilters}>
                Reset pencarian dan filter
              </button>
            )}
          </div>
        )}

        {status === 'ready' && filteredProjects.length > 0 && (
          <>
            {featuredProject && (
              <article className="project-featured">
                <figure className="project-featured-media">
                  <img
                    src={featuredProject.image ?? '/project-sipena.jpg'}
                    alt={
                      featuredProject.imageAlt ??
                      `Pratinjau untuk ${featuredProject.title}`
                    }
                    width={1024}
                    height={488}
                    className="project-featured-img"
                  />
                </figure>

                <div className="project-featured-body">
                  <div>
                    <div className="project-meta-line">
                      <span className="project-number">{featuredProject.indexLabel}</span>
                      <span className="tag-chip">{featuredProject.category}</span>
                      <span className="mono-meta">{featuredProject.year}</span>
                    </div>

                    <h3 className="project-featured-title">{featuredProject.title}</h3>
                    <p className="project-role-line">{featuredProject.role}</p>
                    <p className="project-summary">{featuredProject.summary}</p>

                    <ul className="stack-list" aria-label="Teknologi yang digunakan">
                      {featuredProject.stack.map((tech) => (
                        <li key={tech} className="tag-chip">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={(event) =>
                        openProjectModal(featuredProject, event.currentTarget)
                      }
                    >
                      Buka detail studi kasus
                    </button>
                  </div>
                </div>
              </article>
            )}

            {indexProjects.length > 0 && (
              <ol className="project-index-list">
                {indexProjects.map((project) => (
                  <li key={project.id} className="project-index-row">
                    <div className="project-index-num">
                      <span className="project-number">{project.indexLabel}</span>
                      <span className="mono-meta">{project.year}</span>
                    </div>

                    <div>
                      <div className="project-meta-line">
                        <span className="tag-chip">{project.category}</span>
                      </div>
                      <h3 className="project-index-title">{project.title}</h3>
                      <p className="project-role-line">{project.role}</p>
                      <p className="project-summary">{project.summary}</p>
                      <ul className="stack-list" aria-label="Teknologi proyek">
                        {project.stack.map((tech) => (
                          <li key={tech} className="tag-chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-row-action">
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={(event) => openProjectModal(project, event.currentTarget)}
                      >
                        Buka detail
                      </button>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </>
        )}

        <ProjectModal project={activeProject} onClose={closeProjectModal} />
      </div>
    </section>
  );
}
