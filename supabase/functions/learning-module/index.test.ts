import { LEARNING_MODULES } from "../_shared/lesson-content/learning-modules.ts";
import { releaseLessonForRoles } from "../_shared/lesson-release.ts";

const pilot = LEARNING_MODULES.find((module) => module.slug === "network-effects");
if (!pilot) throw new Error("Missing network-effects fixture");

Deno.test("students receive lesson content without teacher guidance", () => {
  const released = releaseLessonForRoles(pilot, new Set(["student"]), true);
  if ("teacher_pack" in released) throw new Error("Teacher pack leaked to a student");
  if (!released.theory_en || released.quiz_questions.length !== 5) {
    throw new Error("Student lesson content was not preserved");
  }
});

Deno.test("pending teachers receive no teacher guidance", () => {
  const released = releaseLessonForRoles(pilot, new Set(["teacher_pending"]), true);
  if ("teacher_pack" in released) throw new Error("Teacher pack leaked to a pending teacher");
});

Deno.test("verified teachers and admins can explicitly request teacher guidance", () => {
  for (const role of ["teacher_verified", "admin"]) {
    const released = releaseLessonForRoles(pilot, new Set([role]), true);
    if (!released.teacher_pack) throw new Error(`Missing teacher pack for ${role}`);
  }
});
