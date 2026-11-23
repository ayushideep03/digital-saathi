import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('progress updates in demo mode', () => {
  beforeEach(() => {
    const mem = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => { mem.set(k, v); }, removeItem: (k: string) => { mem.delete(k); } });
  });

  it('opening a finished lesson never sets it back to in progress', async () => {
    const { LocalStore } = await import('./localStore');
    const s = new LocalStore();
    await s.updateProgress('u', 'm1-home-screen', { completionStatus: 'completed' });
    await s.updateProgress('u', 'm1-home-screen', { viewedAt: 'x' }, { onCreate: { completionStatus: 'in_progress' }, startLesson: true });
    expect((await s.getProgress('u'))[0].completionStatus).toBe('completed');
  });

  it('a finished exercise does not start its lesson; opening the lesson does', async () => {
    const { LocalStore } = await import('./localStore');
    const s = new LocalStore();
    await s.updateProgress('u', 'm4-online-forms', { exerciseDoneAt: 't' }, { onCreate: { completionStatus: 'not_started' } });
    let p = (await s.getProgress('u')).find((x) => x.lessonId === 'm4-online-forms')!;
    expect(p.completionStatus).toBe('not_started');
    expect(p.practiced).toBe(false);
    await s.updateProgress('u', 'm4-online-forms', { viewedAt: 'v' }, { onCreate: { completionStatus: 'in_progress' }, startLesson: true });
    p = (await s.getProgress('u')).find((x) => x.lessonId === 'm4-online-forms')!;
    expect(p.completionStatus).toBe('in_progress');
  });
});
