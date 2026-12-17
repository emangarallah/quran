import assert from 'node:assert/strict';
import {
  JUZ_LIST,
  SURAHS_LIST,
  getJuzByPage,
  getSurahByPage,
} from '../src/data/quranMeta';

assert.equal(SURAHS_LIST.length, 114, 'The Quran metadata must contain 114 surahs.');
assert.equal(JUZ_LIST.length, 30, 'The Quran metadata must contain 30 juz.');
assert.equal(
  SURAHS_LIST.reduce((total, surah) => total + surah.ayahsCount, 0),
  6236,
  'The surah metadata must total 6,236 ayahs (Kufan count).',
);

for (let index = 0; index < SURAHS_LIST.length; index += 1) {
  const surah = SURAHS_LIST[index];
  assert.equal(surah.number, index + 1, `Unexpected surah number at index ${index}.`);
  assert.ok(surah.name.trim().length > 0, `Surah ${surah.number} must have an Arabic name.`);
  assert.ok(
    Number.isInteger(surah.startPage) && surah.startPage >= 1 && surah.startPage <= 604,
    `Surah ${surah.number} has an invalid start page.`,
  );
  if (index > 0) {
    assert.ok(
      surah.startPage >= SURAHS_LIST[index - 1].startPage,
      `Surah ${surah.number} start page must not go backwards.`,
    );
  }
}

for (let index = 0; index < JUZ_LIST.length; index += 1) {
  const juz = JUZ_LIST[index];
  assert.equal(juz.id, index + 1, `Unexpected juz number at index ${index}.`);
  assert.ok(Number.isInteger(juz.startPage) && juz.startPage >= 1 && juz.startPage <= 604);
  if (index > 0) {
    assert.ok(juz.startPage > JUZ_LIST[index - 1].startPage, 'Juz pages must be increasing.');
  }
}

for (let page = 1; page <= 604; page += 1) {
  const surah = getSurahByPage(page);
  const juz = getJuzByPage(page);
  assert.ok(surah.number >= 1 && surah.number <= 114, `Invalid surah for page ${page}.`);
  assert.ok(juz >= 1 && juz <= 30, `Invalid juz for page ${page}.`);
}

console.log('Quran metadata checks passed: 114 surahs, 6,236 ayahs, 30 juz, and 604 pages.');
