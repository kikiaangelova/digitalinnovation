import type { LearningModule } from "./lesson-content/learning-modules.ts";

export function releaseLessonForRoles(
  module: LearningModule,
  roles: ReadonlySet<string>,
  includeTeacherPack: boolean,
): LearningModule {
  const canReadTeacherPack = roles.has("teacher_verified") || roles.has("admin");
  if (includeTeacherPack && canReadTeacherPack) return module;

  const { teacher_pack: _teacherPack, ...studentModule } = module;
  return studentModule;
}
