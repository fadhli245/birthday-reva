const test = require('node:test');
const assert = require('node:assert/strict');
const duration = require('../js/calendar.js');
const candleMarkup = require('../js/cake.js');
test('tanggal 27 November 2026 menunjukkan 3 tahun 4 bulan 26 hari', () => {
  assert.deepEqual(duration(new Date(2023, 6, 1), new Date(2026, 10, 27)), [3, 4, 26, 0, 0, 0]);
});
test('render kue menghasilkan tepat 20 lilin', () => {
  assert.equal((candleMarkup(20).match(/class="candle"/g) || []).length, 20);
});
test('meminjam hari Februari dengan kalender kabisat secara akurat', () => {
  assert.deepEqual(duration(new Date(2024, 0, 31), new Date(2024, 2, 1)), [0, 1, 1, 0, 0, 0]);
});
test('waktu lokal tetap dihitung sebagai waktu lokal', () => {
  const start = new Date(2023, 6, 1, 0, 0, 0);
  const end = new Date(2023, 6, 2, 1, 2, 3);
  assert.deepEqual(duration(start, end), [0, 0, 1, 1, 2, 3]);
});
