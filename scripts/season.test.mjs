import assert from 'node:assert/strict';
import { test } from 'node:test';
import { isChristmasSeason } from '../src/season.ts';

test('the Christmas look runs from 1 December to 6 January', () => {
  const season = (year, month, day) => isChristmasSeason(new Date(year, month - 1, day, 12));
  for (const date of [[2026, 12, 1], [2026, 12, 25], [2026, 12, 31], [2027, 1, 1], [2027, 1, 6]]) assert.equal(season(...date), true, date.join('-'));
  for (const date of [[2026, 11, 30], [2027, 1, 7], [2027, 2, 1], [2027, 7, 15]]) assert.equal(season(...date), false, date.join('-'));
});
