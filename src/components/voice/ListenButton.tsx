import { Volume2, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSpeaker } from '@/hooks/useSpeech';
import { useLang } from '@/context/LanguageContext';
import type { Lang } from '@/types/content';

/** Read-aloud toggle. Hidden when the browser cannot speak. */
export function ListenButton({ id, text, lang, label, size = 'sm', variant = 'secondary' }: {
  id: string; text: string; lang?: Lang; label?: string; size?: 'sm' | 'md'; variant?: 'secondary' | 'ghost' | 'teal';
}) {
  const { m } = useLang();
  const { supported, speakingId, toggle } = useSpeaker();
  if (!supported) return null;
  const speaking = speakingId === id;
  return (
    <Button type="button" size={size} variant={variant} onClick={() => toggle(id, text, lang)} aria-pressed={speaking}>
      {speaking ? <Square className="size-4 fill-current" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
      {speaking ? m.common.stop : label ?? m.common.listen}
    </Button>
  );
}
