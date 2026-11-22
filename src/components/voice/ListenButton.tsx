import { Loader2, Square, Volume2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSpeaker } from '@/hooks/useSpeech';
import { useLang } from '@/context/LanguageContext';
import type { Lang } from '@/types/content';

/** Read-aloud toggle with loading and error states. */
export function ListenButton({ id, text, lang, label, size = 'sm', variant = 'secondary' }: {
  id: string; text: string; lang?: Lang; label?: string; size?: 'sm' | 'md'; variant?: 'secondary' | 'ghost' | 'teal';
}) {
  const { m } = useLang();
  const { supported, speakingId, status, error, toggle } = useSpeaker();
  if (!supported) return null;
  const active = speakingId === id;
  const loading = active && status === 'loading';
  const myError = error?.id === id ? error.code : null;
  return (
    <span className="inline-flex flex-col items-start gap-1">
      <Button type="button" size={size} variant={variant} onClick={() => toggle(id, text, lang)} aria-pressed={active} aria-busy={loading}>
        {loading ? <Loader2 className="size-5 animate-spin" aria-hidden /> : active ? <Square className="size-4 fill-current" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
        {loading ? m.common.audioLoading : active ? m.common.stop : label ?? m.common.listen}
      </Button>
      {myError && (
        <span role="alert" className="max-w-xs text-[0.9375rem] font-semibold text-danger">
          {myError === 'no-voice' ? m.common.noVoice : m.common.audioError}
          {error?.why && <span className="mt-0.5 block text-[0.75rem] font-normal text-muted" dir="ltr">({error.why})</span>}
        </span>
      )}
    </span>
  );
}
