import { supabase } from '@/integrations/supabase/client';
import type { LearningModule } from '@/data/learning-modules';

interface LearningModuleResponse {
  module?: LearningModule;
  error?: string;
}

/**
 * Loads full lesson content from the authenticated backend. The public
 * browser bundle contains only catalogue metadata.
 */
export async function fetchProtectedLearningModule(
  slug: string,
  options: { includeTeacherPack?: boolean } = {},
): Promise<LearningModule> {
  const { data, error } = await supabase.functions.invoke('learning-module', {
    body: {
      slug,
      includeTeacherPack: options.includeTeacherPack === true,
    },
  });

  if (error) throw error;
  const response = data as LearningModuleResponse | null;
  if (!response?.module) throw new Error(response?.error || 'Lesson unavailable');
  return response.module;
}
