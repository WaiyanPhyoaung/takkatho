export const COURSE_PATHS_KEY = "takkatho_course_paths";
export const COMPLETED_PREFIX = "takkatho_completed_";
export const BOOKMARKS_KEY = "takkatho_lesson_bookmarks";
export const LAST_LESSON_KEY = "takkatho-last-lesson";

export const LEGACY_COMPLETION_IDS: Record<string, string> = {
  "/docker/introduction/what-is-docker": "docker-01-intro",
  "/linux-devops/01-cli-basics/01-navigation-and-files": "linux-devops-01-navigation",
  "/linux-devops/01-cli-basics/02-permissions-and-users": "linux-devops-02-permissions",
  "/linux-devops/02-system-management/01-package-management": "linux-devops-03-packages",
  "/linux-devops/02-system-management/02-processes-and-services": "linux-devops-04-processes-systemd",
  "/linux-devops/03-server-security/01-ssh-keys-and-access": "linux-devops-05-ssh-hardening",
  "/linux-devops/03-server-security/02-firewall-and-hardening": "linux-devops-06-firewall-swap",
  "/linux-devops/04-nginx-reverse-proxy/01-nginx-fundamentals": "linux-devops-07-nginx-basics",
  "/linux-devops/04-nginx-reverse-proxy/02-reverse-proxy-and-ssl": "linux-devops-08-reverse-proxy-ssl",
  "/linux-devops/05-cicd-automation/01-github-actions-basics": "linux-devops-09-github-actions",
  "/linux-devops/05-cicd-automation/02-automated-vps-deployment": "linux-devops-10-automated-deployment",
};

export function lessonPath(value: unknown) {
  if (typeof value !== "string" || !/^\/(?:[\w-]+\/)+[\w-]+\/?$/.test(value)) return null;
  return value.replace(/\/$/, "");
}

export function readStored<T>(storage: Storage, key: string): T | null {
  try {
    return JSON.parse(storage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
}

export type CompletedCourseMap = Record<
  string,
  { path: string; courseDir: string; title: string; completedAt: number }
>;

export function completedLessonPaths(storage: Storage) {
  const paths = new Set<string>();
  const map = readStored<CompletedCourseMap>(storage, COURSE_PATHS_KEY);
  const add = (value: unknown) => {
    const normalized = lessonPath(value);
    if (normalized) paths.add(normalized);
  };
  for (const [key, entry] of Object.entries(map ?? {})) add(entry?.path ?? key);
  for (let i = 0; i < storage.length; i++) {
    const key = storage.key(i);
    if (key?.startsWith(COMPLETED_PREFIX) && storage.getItem(key) === "true") {
      add(key.slice(COMPLETED_PREFIX.length));
    }
  }
  for (const [path, id] of Object.entries(LEGACY_COMPLETION_IDS)) {
    if (storage.getItem(COMPLETED_PREFIX + id) === "true") paths.add(path);
  }
  return paths;
}

export function bookmarkedLessonPaths(storage: Storage) {
  const value = readStored<unknown>(storage, BOOKMARKS_KEY);
  return new Set(Array.isArray(value) ? value.map(lessonPath).filter((path) => path !== null) : []);
}
