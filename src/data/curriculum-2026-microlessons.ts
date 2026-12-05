/**
 * Curriculum 2026–27 · Interactive 7-minute micro-lessons
 *
 * Each micro-lesson layers on top of an existing SubModule (by id) and adds:
 *   1. Story  — a 60-second scene with a specific person and stakes
 *   2. Framework — reuse SubModule.frameworkXx (rendered by player)
 *   3. Decide  — a live decision (2–4 options + short consequence)
 *   4. Reflect — one question, learner answers in their own words
 *   5. Apply   — one 24-hour homework the learner can actually do
 *
 * Voice: Kiki. Warm, direct, informal "ти" in Bulgarian. No corporate fluff.
 */

import { REVISED_MICROLESSONS } from './curriculum-2026-revised-pathways';

export interface MicroLessonDecisionOption {
  labelEn: string;
  labelBg: string;
  /** What actually happens if they pick this. Honest, not moralistic. */
  consequenceEn: string;
  consequenceBg: string;
  /** Kiki's rating of this choice: strong | tradeoff | weak. */
  verdict: 'strong' | 'tradeoff' | 'weak';
}

export interface MicroLesson {
  /** Must match an id from ALL_SUBMODULES_2026. */
  subModuleId: string;
  storyEn: string;
  storyBg: string;
  decisionPromptEn: string;
  decisionPromptBg: string;
  options: MicroLessonDecisionOption[];
  reflectionEn: string;
  reflectionBg: string;
  applyEn: string;
  applyBg: string;
}

export const MICROLESSONS_2026: MicroLesson[] = REVISED_MICROLESSONS;

/** Lookup by sub-module id. Returns undefined when no micro-lesson exists yet. */
export function getMicroLesson(subModuleId: string): MicroLesson | undefined {
  return MICROLESSONS_2026.find(m => m.subModuleId === subModuleId);
}
