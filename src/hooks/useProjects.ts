import { useCallback, useEffect, useState } from 'react';
import type { ProjectItem } from '../types/portfolio';

export type ProjectsStatus = 'loading' | 'ready' | 'error';

interface UseProjectsResult {
  projects: ProjectItem[];
  status: ProjectsStatus;
  errorMessage: string | null;
  reload: () => void;
}

export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [status, setStatus] = useState<ProjectsStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const bypassCache = reloadCount > 0;

    async function fetchProjects() {
      try {
        const response = await fetch('/data/projects.json', {
          signal: controller.signal,
          cache: bypassCache ? 'no-store' : 'default',
        });

        if (!response.ok) {
          throw new Error(`Gagal membaca /data/projects.json (status ${response.status}).`);
        }

        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error('Format /data/projects.json harus berupa array daftar proyek.');
        }

        setProjects(data as ProjectItem[]);
        setStatus('ready');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        const message =
          error instanceof Error
            ? error.message
            : 'Terjadi gangguan saat memuat daftar proyek.';
        setErrorMessage(message);
        setStatus('error');
      }
    }

    void fetchProjects();
    return () => {
      controller.abort();
    };
  }, [reloadCount]);

  const reload = useCallback(() => {
    setStatus('loading');
    setErrorMessage(null);
    setReloadCount((count) => count + 1);
  }, []);

  return { projects, status, errorMessage, reload };
}
