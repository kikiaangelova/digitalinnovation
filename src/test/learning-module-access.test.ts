import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import path from 'path';
import { LEARNING_MODULES } from '@/data/learning-modules';

const clientSource = readFileSync(
  path.resolve(__dirname, '../data/learning-modules.ts'),
  'utf8',
);
const serverSource = readFileSync(
  path.resolve(__dirname, '../../supabase/functions/learning-module/index.ts'),
  'utf8',
);
const releaseSource = readFileSync(
  path.resolve(__dirname, '../../supabase/functions/_shared/lesson-release.ts'),
  'utf8',
);
const playerSource = readFileSync(
  path.resolve(__dirname, '../pages/LearningModulePlayer.tsx'),
  'utf8',
);
const teacherSource = readFileSync(
  path.resolve(__dirname, '../components/teacher-workspace/AssignmentsTab.tsx'),
  'utf8',
);

describe('authenticated lesson release', () => {
  it('ships only public catalogue metadata to the browser', () => {
    expect(LEARNING_MODULES).toHaveLength(10);
    for (const module of LEARNING_MODULES) {
      expect(Object.keys(module)).toEqual(expect.arrayContaining([
        'slug', 'title_en', 'title_bg', 'display_order',
      ]));
      for (const key of Object.keys(module)) {
        expect(['slug', 'title_en', 'title_bg', 'display_order', 'level', 'subject_key']).toContain(key);
      }
      expect(module).not.toHaveProperty('theory_en');
      expect(module).not.toHaveProperty('quiz_questions');
      expect(module).not.toHaveProperty('embedded_case');
      expect(module).not.toHaveProperty('teacher_pack');
    }
    expect(clientSource).not.toContain('NETWORK_EFFECTS_TEACHER_PACK');
    expect(clientSource).not.toContain('CORE_LESSON_REWRITES');
  });

  it('authenticates the user and checks allowed roles before releasing a lesson', () => {
    expect(serverSource).toContain('userClient.auth.getUser()');
    expect(serverSource).toContain('.from("user_roles")');
    expect(serverSource).toContain('["student", "teacher_verified", "admin"]');
    expect(serverSource).toContain('if (!canLearn) return json({ error: "Forbidden" }, 403)');
  });

  it('removes teacher guidance unless a verified teacher or admin requests it', () => {
    expect(releaseSource).toContain('roles.has("teacher_verified") || roles.has("admin")');
    expect(releaseSource).toContain('const { teacher_pack: _teacherPack, ...studentModule } = module');
    expect(serverSource).toContain('releaseLessonForRoles(module, roles, body.includeTeacherPack === true)');
  });

  it('uses the protected service in both student and teacher flows', () => {
    expect(playerSource).toContain('fetchProtectedLearningModule(catalogModule.slug)');
    expect(teacherSource).toContain('fetchProtectedLearningModule(moduleSlug, { includeTeacherPack: true })');
  });
});
