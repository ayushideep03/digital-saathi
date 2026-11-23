import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Keyboard, Loader2, RotateCcw, Send, Square, Trash2, MessageCircleQuestion } from 'lucide-react';
import { useLang } from '@/context/LanguageContext';
import { usePreferences } from '@/context/PreferencesContext';
import { useVoiceInput } from '@/hooks/useVoiceInput';
import { useSpeaker } from '@/hooks/useSpeech';
import { askAssistant, SensitiveDataError, type AssistantResult } from '@/services/ai/assistantClient';
import { speechLocale, langProps } from '@/services/translation';
import { MicButton } from '@/components/voice/MicButton';
import { geminiVoiceGender } from '@/services/speech/geminiVoices';
import { AnswerView, answerSpeechText } from '@/components/voice/AnswerView';
import { Button } from '@/components/ui/button';
import { Notice, PageHeader, Panel, inputClass } from '@/components/ui/misc';
import { VoiceInteraction } from '@/components/illustrations/Scenes';
import { cn, uid } from '@/lib/utils';
import type { Lang } from '@/types/content';
import type { RecognitionErrorCode } from '@/services/speech';

interface Turn { id: string; question: string; answer?: AssistantResult; error?: 'sensitive' }
const CHAT_KEY = 'ds.chat';

function loadChat(): Turn[] {
  try {
    // Drop questions whose answer never arrived (the page was left mid-answer).
    return (JSON.parse(sessionStorage.getItem(CHAT_KEY) ?? '[]') as Turn[]).filter((t) => t.answer || t.error);
  } catch { return []; }
}

export default function AssistantPage() {
  const { m, lang } = useLang();
  const { prefs } = usePreferences();
  const { speak, stop, hasVoice, speakingId, status: speakStatus, finishedId } = useSpeaker();
  /** True while a question is being answered (blocks a second one, e.g. from the mic). */
  const inFlight = useRef(false);
  /** Turn whose question was spoken: when its answer finishes playing, listen for the next question. */
  const voiceTurn = useRef<string | null>(null);
  const [params, setParams] = useSearchParams();
  const [turns, setTurns] = useState<Turn[]>(loadChat);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState('');
  const [followUp, setFollowUp] = useState('');
  const [inputError, setInputError] = useState('');
  // Hinglish and Garhwali speakers use the Hindi recogniser (no Garhwali engine exists;
  // Hindi understands mixed speech best).
  const [speakLang, setSpeakLang] = useState<'hi' | 'en' | 'ur'>(lang === 'en' ? 'en' : lang === 'ur' ? 'ur' : 'hi');
  // Follow the app language when it changes (the learner can still pick another for the mic).
  useEffect(() => { setSpeakLang(lang === 'en' ? 'en' : lang === 'ur' ? 'ur' : 'hi'); }, [lang]);
  const endRef = useRef<HTMLLIElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { try { sessionStorage.setItem(CHAT_KEY, JSON.stringify(turns.slice(-20))); } catch { /* ignore */ } }, [turns]);

  const ask = useCallback(async (q: string, viaVoice = false) => {
    const question = q.trim();
    if (!question || inFlight.current) return;
    if (question.length > 500) { setInputError(m.assistant.errors.tooLong); return; }
    setInputError('');
    stop();
    const id = uid('t');
    voiceTurn.current = viaVoice ? id : null;
    setTurns((t) => [...t, { id, question }]);
    setBusy(true);
    inFlight.current = true;
    requestAnimationFrame(() => endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    const history = turns.filter((t) => t.answer && !t.answer.noMatch).slice(-3).flatMap((t) => (t.answer && !t.answer.noMatch ? [
      { role: 'user' as const, text: t.question },
      { role: 'assistant' as const, text: [t.answer.intro, ...t.answer.steps].join('\n') },
    ] : []));
    try {
      const answer = await askAssistant(question, lang, history, geminiVoiceGender(prefs.geminiVoice));
      setTurns((t) => t.map((x) => (x.id === id ? { ...x, answer } : x)));
      if (prefs.autoRead && !answer.noMatch) speak(id, answerSpeechText(answer, m.assistant), answer.language);
    } catch (err) {
      if (err instanceof SensitiveDataError) setTurns((t) => t.map((x) => (x.id === id ? { ...x, question: '••••', error: 'sensitive' } : x)));
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  }, [lang, m, prefs.autoRead, prefs.geminiVoice, speak, stop, turns]);

  const voice = useVoiceInput((heard) => ask(heard, true));

  // Conversation flow: after reading the answer to a spoken question, listen again.
  // Phones that need a tap to start the mic simply wait for one (no error shown).
  // Only when the answer was read to the end: pressing Stop or Clear never opens the mic.
  const wasSpeaking = useRef<string | null>(null);
  useEffect(() => {
    const prev = wasSpeaking.current;
    wasSpeaking.current = speakingId;
    if (prev && prev === voiceTurn.current && speakingId === null && finishedId === prev && voice.state === 'idle') {
      voiceTurn.current = null;
      voice.start(speechLocale[speakLang as Lang], true);
    }
  }, [speakingId, finishedId, voice, speakLang]);

  // Arrive from the home page with ?listen=1 or ?q=...
  const handledParams = useRef(false);
  useEffect(() => {
    if (handledParams.current) return;
    handledParams.current = true;
    const q = params.get('q');
    if (q) { ask(q); setParams({}, { replace: true }); }
    else if (params.get('listen') === '1') { voice.start(speechLocale[speakLang as Lang], true); setParams({}, { replace: true }); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Suggested next questions from the latest answer (not after a clarifying question).
  const lastAnswer = turns[turns.length - 1]?.answer;
  const lastFollowUps = lastAnswer && !lastAnswer.needsClarification ? lastAnswer.followUps ?? [] : [];

  const onFollowUp = (e: FormEvent | KeyboardEvent) => {
    e.preventDefault();
    if (!followUp.trim()) return;
    ask(followUp);
    setFollowUp('');
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) { setInputError(m.common.required); inputRef.current?.focus(); return; }
    ask(text);
    setText('');
  };

  const errorText: Record<RecognitionErrorCode, string> = {
    'not-supported': m.assistant.errors.notSupported,
    'permission-denied': m.assistant.errors.permissionDenied,
    'no-speech': m.assistant.errors.noSpeech,
    network: m.assistant.errors.network,
    'audio-capture': m.assistant.errors.audioCapture,
    aborted: m.assistant.errors.generic,
    generic: m.assistant.errors.generic,
  };

  return (
    <div>
      <PageHeader title={m.assistant.title} desc={m.assistant.desc} />

      <Panel className="p-0 sm:p-0">
        <div className="grid gap-6 p-5 sm:p-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <div className="flex flex-col items-center gap-5">
            <div role="radiogroup" aria-label={m.assistant.voiceLang} className="flex flex-wrap items-center justify-center gap-2">
              <span className="w-full text-center text-base font-semibold text-muted">{m.assistant.voiceLang}</span>
              {(['hi', 'ur', 'en'] as const).map((l) => (
                <button
                  key={l}
                  role="radio"
                  aria-checked={speakLang === l}
                  onClick={() => setSpeakLang(l)}
                  disabled={voice.state === 'listening'}
                  {...langProps(l)}
                  className={cn('min-h-11 rounded-full border px-4 font-semibold', speakLang === l ? 'border-navy bg-navy text-white' : 'border-sand-300 bg-white text-navy')}
                >
                  {l === 'hi' ? 'हिन्दी / Hinglish / गढ़वाली' : l === 'ur' ? 'اردو' : 'English'}
                </button>
              ))}
            </div>
            <MicButton
              state={voice.state}
              onStart={() => { stop(); voice.start(speechLocale[speakLang as Lang]); }}
              onStop={voice.stop}
              label={m.assistant.tapToSpeak}
              listeningLabel={m.assistant.listening}
              disabled={busy}
            />
            {voice.interim && <p className="max-w-sm text-center text-[1.125rem] italic text-muted" aria-live="polite">“{voice.interim}”</p>}
          </div>

          <div className="space-y-4">
            {voice.state === 'error' && voice.error && (
              <Notice tone={voice.error === 'no-speech' ? 'info' : 'warning'} role="alert">
                <p>{errorText[voice.error]}</p>
                {voice.error !== 'not-supported' && voice.error !== 'permission-denied' && (
                  <Button size="sm" variant="secondary" className="mt-3" onClick={() => voice.start(speechLocale[speakLang as Lang])}>
                    <RotateCcw className="size-4" aria-hidden /> {m.common.retry}
                  </Button>
                )}
              </Notice>
            )}
            {!hasVoice(lang) && <Notice tone="neutral">{m.assistant.noVoiceOutput}</Notice>}
            <form onSubmit={onSubmit} className="space-y-3" noValidate>
              <label htmlFor="ask-input" className="flex items-center gap-2 font-semibold text-navy">
                <Keyboard className="size-5" aria-hidden /> {m.home.typeInstead}
              </label>
              <textarea
                id="ask-input"
                ref={inputRef}
                rows={3}
                maxLength={600}
                value={text}
                onChange={(e) => { setText(e.target.value); setInputError(''); }}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (!busy) onSubmit(e); } }}
                placeholder={m.assistant.typePlaceholder}
                aria-invalid={!!inputError}
                aria-describedby={inputError ? 'ask-input-error' : undefined}
                className={cn(inputClass, 'resize-none')}
              />
              {inputError && <p id="ask-input-error" role="alert" className="font-semibold text-danger">{inputError}</p>}
              <Button type="submit" variant="primary" className="w-full sm:w-auto" disabled={busy}>
                <Send className="size-5" aria-hidden /> {m.assistant.send}
              </Button>
            </form>
          </div>
        </div>
        <p className="border-t border-line bg-ivory px-5 py-3 text-base text-muted sm:px-8">{m.assistant.disclaimer}</p>
      </Panel>

      {turns.length === 0 ? (
        <section aria-labelledby="examples" className="mt-10 grid items-center gap-6 md:grid-cols-[1fr_220px]">
          <div>
            <h2 id="examples" className="mb-4 text-[1.375rem] font-bold">{m.assistant.examplesTitle}</h2>
            <ul className="divide-y divide-line rounded-lg border border-line bg-white">
              {m.assistant.examples.map((ex) => (
                <li key={ex}>
                  <button onClick={() => ask(ex)} className="flex min-h-14 w-full items-center gap-3 px-4 py-3 text-start font-semibold text-navy hover:bg-softblue">
                    <MessageCircleQuestion className="size-5 shrink-0 text-teal" aria-hidden /> {ex}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <VoiceInteraction className="mx-auto hidden w-52 md:block" />
        </section>
      ) : (
        <section aria-labelledby="history" className="mt-10">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="history" className="text-[1.375rem] font-bold">{m.assistant.historyTitle}</h2>
            <Button variant="ghost" size="sm" onClick={() => { stop(); setTurns([]); }}>
              <Trash2 className="size-4" aria-hidden /> {m.assistant.clear}
            </Button>
          </div>
          <ol className="space-y-6">
            {turns.map((t, i) => (
              <li key={t.id} ref={i === turns.length - 1 ? endRef : undefined} className="space-y-3">
                <div className="ms-auto max-w-[85%] rounded-lg rounded-ee-sm bg-sand px-4 py-3">
                  <p className="text-[0.875rem] font-bold text-muted">{m.assistant.you}</p>
                  <p className="text-[1.125rem]">{t.question}</p>
                </div>
                <div className="max-w-[95%] rounded-lg rounded-es-sm border border-line bg-white px-4 py-4 sm:px-6" aria-live="polite">
                  <p className="mb-2 text-[0.875rem] font-bold text-teal">{m.assistant.saathi}</p>
                  {t.error === 'sensitive' ? (
                    <Notice tone="danger">{m.assistant.sensitiveWarning}</Notice>
                  ) : t.answer ? (
                    <AnswerView answer={t.answer} id={t.id} onReply={busy || turns[i + 1] ? undefined : (c) => ask(c)} answeredWith={turns[i + 1]?.question} />
                  ) : (
                    <p className="flex items-center gap-2 font-semibold text-muted"><Loader2 className="size-5 animate-spin" aria-hidden /> {m.assistant.processing}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
          {/* Follow-up: continue the same conversation right under the latest answer. */}
          <section aria-labelledby="followup-title" className="mt-6 rounded-lg border-2 border-teal/30 bg-white p-4 sm:p-5">
            <h3 id="followup-title" className="text-[1.125rem] font-bold text-navy">{m.assistant.followUpTitle}</h3>
            {speakingId && speakStatus !== 'idle' && turns.some((t) => t.id === speakingId) && (
              <Button variant="secondary" size="sm" className="mt-3" onClick={stop} aria-live="polite">
                {speakStatus === 'loading' ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <Square className="size-4 fill-current" aria-hidden />}
                {speakStatus === 'loading' ? m.common.audioLoading : m.assistant.speaking} · {m.common.stop}
              </Button>
            )}
            {!busy && lastFollowUps.length > 0 && (
              <div className="mt-3">
                <p className="text-[0.9375rem] font-semibold text-muted">{m.assistant.suggestedQs}</p>
                <ul className="mt-2 flex flex-wrap gap-2" {...langProps(lastAnswer?.language ?? lang)}>
                  {lastFollowUps.map((fq) => (
                    <li key={fq}>
                      <button type="button" onClick={() => ask(fq)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-teal/40 bg-teal-50 px-4 py-2 text-start font-semibold text-navy hover:border-teal">
                        <MessageCircleQuestion className="size-4 shrink-0 text-teal" aria-hidden /> {fq}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <form onSubmit={onFollowUp} className="mt-4 flex items-start gap-3" noValidate>
              <div className="min-w-0 flex-1">
                <label htmlFor="followup-input" className="sr-only">{m.assistant.followUpPlaceholder}</label>
                <textarea
                  id="followup-input"
                  rows={1}
                  maxLength={600}
                  value={followUp}
                  onChange={(e) => setFollowUp(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (!busy) onFollowUp(e); } }}
                  placeholder={m.assistant.followUpPlaceholder}
                  className={cn(inputClass, 'min-h-12 resize-none')}
                />
              </div>
              <Button type="submit" variant="primary" className="min-h-12 shrink-0" disabled={busy || !followUp.trim()} aria-label={m.assistant.send}>
                <Send className="size-5 rtl:-scale-x-100" aria-hidden /> <span className="hidden sm:inline">{m.assistant.send}</span>
              </Button>
            </form>
            <div className="mt-4 flex flex-col items-center gap-2 border-t border-line pt-4">
              <MicButton
                size="md"
                state={voice.state}
                onStart={() => { stop(); voice.start(speechLocale[speakLang as Lang]); }}
                onStop={voice.stop}
                label={m.assistant.askAnother}
                listeningLabel={m.assistant.listening}
                disabled={busy}
              />
              {voice.interim && <p className="max-w-sm text-center text-[1.125rem] italic text-muted">“{voice.interim}”</p>}
              {voice.state === 'error' && voice.error && <p role="alert" className="max-w-sm text-center font-semibold text-danger">{errorText[voice.error]}</p>}
            </div>
          </section>
        </section>
      )}
    </div>
  );
}
