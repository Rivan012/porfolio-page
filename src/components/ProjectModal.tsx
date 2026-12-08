import { useEffect, useRef } from 'react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project) {
      if (!dialog.open) {
        dialog.showModal();
      }
      closeBtnRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [project]);

  if (!project) {
    return <dialog ref={dialogRef} className="project-dialog" aria-hidden="true" />;
  }

  const hasRepo = Boolean(project.caseStudy.repoUrl?.trim());
  const hasLive = Boolean(project.caseStudy.liveUrl?.trim());

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      aria-labelledby="modal-project-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-header">
          <div>
            <p className="mono-meta">
              {project.indexLabel} / {project.category} / {project.year}
            </p>
            <h2 id="modal-project-title" className="dialog-title">
              {project.title}
            </h2>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            aria-label="Tutup detail studi kasus"
          >
            Tutup
          </button>
        </div>

        <div className="dialog-body">
          <div>
            <h3 className="dialog-section-title">Peran dan Ringkasan</h3>
            <p className="dialog-section-text">
              {project.role}. {project.summary}
            </p>
          </div>

          <div>
            <h3 className="dialog-section-title">Masalah</h3>
            <p className="dialog-section-text">{project.caseStudy.problem}</p>
          </div>

          <div>
            <h3 className="dialog-section-title">Pendekatan</h3>
            <p className="dialog-section-text">{project.caseStudy.approach}</p>
          </div>

          <div>
            <h3 className="dialog-section-title">Hasil</h3>
            <p className="dialog-section-text">{project.caseStudy.outcome}</p>
          </div>

          <div>
            <h3 className="dialog-section-title">Teknologi</h3>
            <ul className="stack-list">
              {project.stack.map((tech) => (
                <li key={tech} className="tag-chip">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="dialog-footer">
          {hasRepo || hasLive ? (
            <div className="contact-actions-inline">
              {hasLive && (
                <a
                  href={project.caseStudy.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Buka situs proyek
                </a>
              )}
              {hasRepo && (
                <a
                  href={project.caseStudy.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  Lihat kode sumber
                </a>
              )}
            </div>
          ) : (
            <p className="mono-meta">
              Tautan repositori dan demo belum diisi di public/data/projects.json.
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
