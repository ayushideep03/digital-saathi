import { describe, expect, it } from 'vitest';
import { extractPcm, smooth } from './tts';

function wavWithTrailer(samples: number[], rate: number): Uint8Array {
  const data = samples.length * 2;
  const trailer = new Uint8Array(64).fill(0x7f); // stands in for Gemini's C2PA block
  const buf = new Uint8Array(44 + data + 8 + trailer.length);
  const v = new DataView(buf.buffer);
  const str = (o: number, s: string) => { for (let i = 0; i < s.length; i++) buf[o + i] = s.charCodeAt(i); };
  str(0, 'RIFF'); v.setUint32(4, buf.length - 8, true); str(8, 'WAVE');
  str(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
  str(36, 'data'); v.setUint32(40, data, true);
  samples.forEach((s, i) => v.setInt16(44 + i * 2, s, true));
  str(44 + data, 'C2PA'); v.setUint32(48 + data, trailer.length, true);
  buf.set(trailer, 52 + data);
  return buf;
}

describe('Gemini voice audio', () => {
  it('keeps only the audio samples of a WAV that has extra chunks', () => {
    const samples = Array.from({ length: 1000 }, (_, i) => (i % 2 ? 1000 : -1000));
    const { samples: out, rate } = extractPcm(wavWithTrailer(samples, 24000), 'audio/wav');
    expect(rate).toBe(24000);
    expect(out.length).toBe(1000);
    expect(Array.from(out.slice(0, 4))).toEqual([-1000, 1000, -1000, 1000]);
  });

  it('reads raw PCM with the rate from the mime type', () => {
    const raw = new Uint8Array([1, 0, 2, 0, 3, 0]);
    const { samples, rate } = extractPcm(raw, 'audio/L16;codec=pcm;rate=24000');
    expect(rate).toBe(24000);
    expect(Array.from(samples)).toEqual([1, 2, 3]);
  });

  it('fades both ends to silence and trims long silent tails', () => {
    const rate = 24000;
    const loud = new Int16Array(rate).fill(8000); // 1 s of sound
    const withTail = new Int16Array(rate * 3);
    withTail.set(loud); // then 2 s of silence
    const out = smooth(withTail, rate);
    expect(out[0]).toBe(0);
    expect(out[out.length - 1]).toBe(0);
    expect(out.length).toBeLessThan(rate * 1.2);
  });
});
