import { describe, expect, it } from 'vitest';
import { gate } from './siteGate';

const req = (path: string, headers: Record<string, string>) => new Request(`https://example.test${path}`, { headers });

describe('password gate', () => {
  it('shows the password page for a normal page load', async () => {
    const d = await gate(req('/', { 'sec-fetch-dest': 'document', accept: 'text/html' }));
    expect(await d.block!.text()).toContain('Enter password');
  });

  it('shows the password page (not "Locked") for a page load re-sent by a service worker', async () => {
    const d = await gate(req('/', { 'sec-fetch-dest': 'empty', 'sec-fetch-mode': 'same-origin', accept: 'text/html,application/xhtml+xml,*/*;q=0.8' }));
    expect(d.block!.status).toBe(401);
    expect(await d.block!.text()).toContain('Enter password');
  });

  it('lets the offline helper update itself without the password', async () => {
    expect((await gate(req('/sw.js', { 'sec-fetch-dest': 'serviceworker' }))).block).toBeUndefined();
    expect((await gate(req('/workbox-677d7057.js', { 'sec-fetch-dest': 'script' }))).block).toBeUndefined();
  });

  it('still locks scripts and data without the password session', async () => {
    expect(await (await gate(req('/assets/index.js', { 'sec-fetch-dest': 'script', accept: '*/*' }))).block!.text()).toBe('Locked');
    expect((await gate(req('/api/assistant', { accept: 'application/json' }))).block!.status).toBe(401);
  });
});
