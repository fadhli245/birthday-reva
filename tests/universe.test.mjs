import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { relationshipDuration } from '../src/utils/calendar.js';
import { SITE_CONTENT } from '../src/data/content.js';

test('tanggal 27 November 2026 menunjukkan 3 tahun 4 bulan 26 hari', () => {
  assert.deepEqual(
    relationshipDuration(new Date(2023, 6, 1), new Date(2026, 10, 27)),
    [3, 4, 26, 0, 0, 0]
  );
});

test('meminjam hari Februari dengan kalender kabisat secara akurat', () => {
  assert.deepEqual(
    relationshipDuration(new Date(2024, 0, 31), new Date(2024, 2, 1)),
    [0, 1, 1, 0, 0, 0]
  );
});

test('waktu lokal tetap dihitung sebagai waktu lokal', () => {
  const start = new Date(2023, 6, 1, 0, 0, 0);
  const end = new Date(2023, 6, 2, 1, 2, 3);
  assert.deepEqual(relationshipDuration(start, end), [0, 0, 1, 1, 2, 3]);
});

test('semua 9 foto asli tersedia di public/images/memories/', () => {
  assert.equal(SITE_CONTENT.photos.length, 9);
  for (const photo of SITE_CONTENT.photos) {
    const filePath = path.join(process.cwd(), 'public', photo.src);
    assert.equal(fs.existsSync(filePath), true, `Missing photo: ${photo.src}`);
  }
});

test('tujuh alasan terisi, sisanya kosong, dan kue memiliki 20 lilin', () => {
  assert.equal(SITE_CONTENT.reasons.items.length, 20);
  assert.equal(SITE_CONTENT.reasons.items.filter(Boolean).length, 7);
  assert.equal(SITE_CONTENT.reasons.items[7], '');
  assert.equal(fs.existsSync(path.join(process.cwd(), 'public', SITE_CONTENT.movie.src)), true);
  assert.equal(fs.existsSync(path.join(process.cwd(), 'public', SITE_CONTENT.audio.src)), true);
  const finaleCode = fs.readFileSync(
    path.join(process.cwd(), 'src/components/BirthdayFinaleSection.jsx'),
    'utf8'
  );
  assert.match(finaleCode, /const TOTAL_CANDLES = 20;/);
});

test('pesan penutup persis sesuai permintaan', () => {
  assert.equal(
    SITE_CONTENT.finale.closingExact,
    'I Love You, Bbeb Forever and Always Sayangkuuu..'
  );
});
