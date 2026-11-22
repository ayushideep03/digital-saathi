import { test, expect } from 'vitest';
import en from './en';
import ur from './ur';
import gbm from './gbm';
import hi from './hi';
import hinglish from './hinglish';
const shape = (o: unknown): unknown => Array.isArray(o) ? o.map(shape) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, shape(v)])) : typeof o;
const placeholders = (o: unknown, p = ''): string[] => typeof o === 'string' ? [(p + ':' + (o.match(/\{\w+\}/g) ?? []).sort().join())] : o && typeof o === 'object' ? Object.entries(o).flatMap(([k, v]) => placeholders(v, p + '.' + k)) : [];
for (const [n, l] of Object.entries({ ur, gbm, hi, hinglish })) test(n, () => { expect(shape(l)).toEqual(shape(en)); expect(placeholders(l)).toEqual(placeholders(en)); });
