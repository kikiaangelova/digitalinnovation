/**
 * Pilot-readiness checkpoint: a failed load of the student's classes /
 * assignments must never look like "no class" or "nothing assigned".
 *
 * Uses the REAL useMySubjects hook against a mocked backend client.
 * All fixtures are fake — no real student, classroom or assignment data.
 */
import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import LearningModules from '@/pages/LearningModules';
import SubjectDetail from '@/pages/SubjectDetail';

const FAKE_USER = vi.hoisted(() => ({ id: 'fake-student-0001' }));
const FAKE_CLASSROOM = {
  id: 'fake-classroom-0001',
  name: 'Fixture Class 11Z',
  subject_key: 'digital-innovation',
  is_active: true,
};
const FAKE_ASSIGNMENT = {
  id: 'fake-assignment-0001',
  classroom_id: 'fake-classroom-0001',
  classroom_name: 'Fixture Class 11Z',
  subject_key: 'digital-innovation',
  assignment_type: 'learn_module',
  module_slug: 'network-effects',
  case_id: null,
  journey_stage: null,
  note: 'Fixture note for the pilot',
  due_date: '2027-01-15',
};
const FAKE_MODULE = vi.hoisted(() => ({
  slug: 'network-effects',
  dbId: 'fake-module-0001',
  title_en: 'Network Effects',
  title_bg: 'Мрежови ефекти',
  subject_key: 'digital-innovation',
  display_order: 1,
  hasRichContent: true,
  registered: true,
  staticModule: null,
}));

const rpc = vi.hoisted(() => vi.fn());
const lang = vi.hoisted(() => ({ current: 'en' as 'en' | 'bg' }));

vi.mock('@/integrations/supabase/client', () => ({
  supabase: {
    rpc,
    from: () => {
      const q: any = {
        select: () => q,
        eq: () => q,
        then: (r: any, j: any) => Promise.resolve({ data: [], error: null }).then(r, j),
      };
      return q;
    },
  },
}));
vi.mock('@/context/AuthContext', () => ({
  useAuth: () => ({ user: FAKE_USER, userRole: 'student', loading: false }),
}));
vi.mock('@/context/LangContext', () => ({
  useLang: () => ({ lang: lang.current, setLang: vi.fn(), t: {} }),
}));
vi.mock('@/components/layout/AppHeader', () => ({ default: () => null }));
vi.mock('@/hooks/useModuleCatalog', () => {
  const forSubject = (key: string) => (key === 'digital-innovation' ? [FAKE_MODULE] : []);
  const bySlug = new Map([[FAKE_MODULE.slug, FAKE_MODULE]]);
  const value = { catalog: [FAKE_MODULE], bySlug, forSubject, loading: false, error: null };
  return { useModuleCatalog: () => value };
});

type Backend = 'fail' | 'ok' | 'empty';
let backend: Backend = 'ok';

function installBackend() {
  rpc.mockImplementation(async (fn: string) => {
    if (backend === 'fail') {
      return { data: null, error: { message: 'fixture: network request failed' } };
    }
    if (backend === 'empty') return { data: [], error: null };
    if (fn === 'get_my_classroom_summaries') return { data: [FAKE_CLASSROOM], error: null };
    if (fn === 'get_my_classroom_assignments') return { data: [FAKE_ASSIGNMENT], error: null };
    return { data: [], error: null };
  });
}

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/learn" element={<LearningModules />} />
        <Route path="/learn/subject/:subjectKey" element={<SubjectDetail />} />
      </Routes>
    </MemoryRouter>,
  );
}

const NO_CLASS_EN = /You haven't joined a class yet/i;
const NO_CLASS_BG = /Все още не си се присъединил към клас/i;

beforeEach(() => {
  vi.clearAllMocks();
  vi.spyOn(console, 'error').mockImplementation(() => {});
  lang.current = 'en';
  backend = 'ok';
  installBackend();
});

describe('My Subjects (/learn) — load failure is not an empty state', () => {
  it('failure → Retry → the assigned subject and its assignment are shown (EN)', async () => {
    backend = 'fail';
    renderAt('/learn');

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent("We couldn't load your classes and assignments");
    // Never imply "no class" after a failed load.
    expect(screen.queryByText(NO_CLASS_EN)).not.toBeInTheDocument();
    // The catalog stays available.
    expect(screen.getByText('Learning areas')).toBeInTheDocument();

    const callsBeforeRetry = rpc.mock.calls.length;
    backend = 'ok';
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Fixture Class 11Z')).toBeInTheDocument();
    expect(screen.getByText(/1\s+assignment/)).toBeInTheDocument();
    expect(screen.getByText(/Next due/)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.queryByText(NO_CLASS_EN)).not.toBeInTheDocument();
    // Retry went through the existing refresh: both RPCs were called again.
    expect(rpc.mock.calls.length).toBe(callsBeforeRetry + 2);
  });

  it('shows the Bulgarian error and Retry label, not the join-a-class state', async () => {
    lang.current = 'bg';
    backend = 'fail';
    renderAt('/learn');

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent('Не успяхме да заредим твоите класове и задачи');
    expect(screen.getByRole('button', { name: 'Опитай отново' })).toBeInTheDocument();
    expect(screen.queryByText(NO_CLASS_BG)).not.toBeInTheDocument();
  });

  it('a repeated failure keeps the error visible', async () => {
    backend = 'fail';
    renderAt('/learn');
    fireEvent.click(await screen.findByRole('button', { name: 'Retry' }));
    await waitFor(() => expect(rpc.mock.calls.length).toBe(4));
    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.queryByText(NO_CLASS_EN)).not.toBeInTheDocument();
  });

  it('genuine empty result shows the join-a-class state and no error', async () => {
    backend = 'empty';
    renderAt('/learn');
    expect(await screen.findByText(NO_CLASS_EN)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.getByText('Learning areas')).toBeInTheDocument();
  });
});

describe('Subject page — load failure does not silently drop assigned work', () => {
  it('failure → Retry → the teacher-assigned module with class and note is shown (EN)', async () => {
    backend = 'fail';
    renderAt('/learn/subject/digital-innovation');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      "We couldn't load your classes and assignments",
    );
    expect(screen.queryByText('Assigned by your teacher')).not.toBeInTheDocument();
    // The subject's own modules stay browsable.
    expect(await screen.findByText('Network Effects')).toBeInTheDocument();

    backend = 'ok';
    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(await screen.findByText('Assigned by your teacher')).toBeInTheDocument();
    expect(screen.getByText(/Fixture Class 11Z/)).toBeInTheDocument();
    expect(screen.getByText(/Fixture note for the pilot/)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('shows the Bulgarian error on the subject page', async () => {
    lang.current = 'bg';
    backend = 'fail';
    renderAt('/learn/subject/digital-innovation');
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Не успяхме да заредим твоите класове и задачи',
    );
    expect(screen.getByRole('button', { name: 'Опитай отново' })).toBeInTheDocument();
  });

  it('genuine "nothing assigned" shows modules without an error or an assigned section', async () => {
    backend = 'empty';
    renderAt('/learn/subject/digital-innovation');
    expect(await screen.findByText('Network Effects')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.queryByText('Assigned by your teacher')).not.toBeInTheDocument();
  });
});
