// Node's own test runner, no test dependencies: `node --test test/` (Node 22.18+ runs the .ts file as it is)
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatCountdown } from '../src/components/ActivitiesWidget/countdown.ts';

const uk = { days: 'дн', hours: 'год', minutes: 'хв' };
const translate = (key) => uk[key];

test('less than an hour stays in minutes', () => {
	assert.equal(formatCountdown(1, translate), '1 хв');
	assert.equal(formatCountdown(59, translate), '59 хв');
});

test('an hour or more shows hours and minutes', () => {
	assert.equal(formatCountdown(60, translate), '1 год');
	assert.equal(formatCountdown(1423, translate), '23 год 43 хв');
	assert.equal(formatCountdown(1439, translate), '23 год 59 хв');
});

test('a day or more shows days, hours and minutes, without the units that come to zero', () => {
	assert.equal(formatCountdown(1440, translate), '1 дн');
	assert.equal(formatCountdown(1445, translate), '1 дн 5 хв');
	assert.equal(formatCountdown(1565, translate), '1 дн 2 год 5 хв');
	assert.equal(formatCountdown(2 * 1440 + 180, translate), '2 дн 3 год');
});

test('a fraction or a negative number never shows as odd minutes', () => {
	assert.equal(formatCountdown(90.9, translate), '1 год 30 хв');
	assert.equal(formatCountdown(0, translate), '0 хв');
	assert.equal(formatCountdown(-5, translate), '0 хв');
});
