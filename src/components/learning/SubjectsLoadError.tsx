/**
 * SubjectsLoadError
 * -----------------
 * Shown when the learner's classes/assignments could not be loaded.
 * A failed load is NOT an empty state: the copy never claims the
 * learner has no class or no assignments, and Retry re-runs the load.
 */
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SubjectsLoadErrorProps {
  lang: 'bg' | 'en';
  onRetry: () => void | Promise<void>;
}

export default function SubjectsLoadError({ lang, onRetry }: SubjectsLoadErrorProps) {
  const bg = lang === 'bg';
  return (
    <section
      role="alert"
      data-testid="subjects-load-error"
      className="rounded-xl border border-destructive/40 bg-destructive/5 p-5 space-y-3"
    >
      <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 text-destructive shrink-0" aria-hidden="true" />
        {bg
          ? 'Не успяхме да заредим твоите класове и задачи'
          : "We couldn't load your classes and assignments"}
      </h2>
      <p className="text-sm text-muted-foreground">
        {bg
          ? 'Това е проблем със зареждането, а не знак, че нямаш задачи. Провери връзката си и опитай отново.'
          : 'This is a loading problem, not a sign that you have nothing assigned. Check your connection and try again.'}
      </p>
      <Button
        variant="outline"
        size="sm"
        className="min-h-[44px]"
        onClick={() => void onRetry()}
      >
        <RefreshCw className="h-4 w-4 mr-1" aria-hidden="true" />
        {bg ? 'Опитай отново' : 'Retry'}
      </Button>
    </section>
  );
}
