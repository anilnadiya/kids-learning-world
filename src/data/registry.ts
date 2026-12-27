import { GRADES, type GradeId, type GradeMeta, type ProgressRecord } from "./types";
import type { WorldConfig } from "@/config/worlds";
import { APP_CONFIG } from "@/config/app";

/**
 * Returns grades currently available for profile selection.
 * Flip APP_CONFIG.features.std1To3Grades to unlock Standard 1–3 automatically.
 */
export function getAvailableGrades(): GradeMeta[] {
  if (APP_CONFIG.features.std1To3Grades) {
    return GRADES;
  }
  return GRADES.filter((g) => g.enabled);
}

/**
 * Filters grade-tagged curriculum items cleanly for future Standard 1–3 expansion.
 * Items without explicit grades default to available for all learners.
 */
export function filterByGrade<T extends { grades?: GradeId[] }>(
  items: readonly T[],
  grade: GradeId
): T[] {
  return items.filter((item) => !item.grades || item.grades.length === 0 || item.grades.includes(grade));
}

/**
 * Computes completed item count for any WorldConfig entry,
 * cleanly handling category-scoped worlds (e.g. Stories & Rhymes).
 */
export function getWorldProgressCount(
  world: WorldConfig,
  progress: readonly ProgressRecord[]
): number {
  return progress.filter((p) => {
    if (!p.completed) return false;
    if (p.module !== world.progressModule) return false;
    if (world.progressCategory) return p.category === world.progressCategory;
    // Exclude category-scoped sub-worlds (like stories) from general GK totals
    if (world.id === "gk" && p.category === "stories") return false;
    return true;
  }).length;
}
