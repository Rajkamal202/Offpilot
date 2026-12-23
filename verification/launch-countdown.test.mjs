import assert from 'node:assert/strict';
import test from 'node:test';

import { launchTimestamp, launchTimeRemaining } from '../src/lib/launch.ts';

test('midnight on 1 January 2027 in Kolkata matches the UTC launch instant', () => {
  assert.equal(new Date(launchTimestamp).toISOString(), '2026-12-31T18:30:00.000Z');
  const local = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(launchTimestamp);
  const parts = Object.fromEntries(local.map(({ type, value }) => [type, value]));
  assert.deepEqual([parts.day, parts.month, parts.year, parts.hour, parts.minute], ['1', 'January', '2027', '00', '00']);
});

test('the countdown rounds up before launch and remains at zero afterwards', () => {
  const before = Date.parse('2026-12-30T17:27:55Z');
  assert.deepEqual(launchTimeRemaining(before), { days: 1, hours: 1, minutes: 2, seconds: 5 });
  assert.deepEqual(launchTimeRemaining(launchTimestamp - 1), { days: 0, hours: 0, minutes: 0, seconds: 1 });
  const zero = { days: 0, hours: 0, minutes: 0, seconds: 0 };
  assert.deepEqual(launchTimeRemaining(launchTimestamp), zero);
  assert.deepEqual(launchTimeRemaining(launchTimestamp + 86400000), zero);
});
