const { test } = require('node:test'), assert = require('node:assert');
require('../js/yonetisim.js');
const Y = globalThis.IZA.yonetisim, H = require('../araclar/hoca-kurallari.js');

test('en az altı ekran var ve her ekran bir karara, bulguya, öğeye bağlı', () => {
  assert.ok(Y.ekranlar.length >= 6);
  for (const e of Y.ekranlar) {
    assert.ok(e.karar.length && e.oge.length && e.bolum.length && e.bulgu, e.id);
    e.karar.forEach(k => assert.ok(Y.karar(k), e.id + ' → ' + k));
    ['bakis', 'neden', 'derin', 'soru'].forEach(a => assert.ok(e[a], e.id + ' ' + a));
  }
});
test('sekiz öğenin ve bütün kararların en az bir ekranı var', () => {
  for (const o of Object.keys(Y.ogeler)) assert.ok(Y.ekranlar.some(e => e.oge.includes(Number(o))), 'öğe ' + o);
  for (const k of Y.kararlar) assert.ok(Y.ekranlar.some(e => e.id !== 'ekip-kararlar' && e.karar.includes(k.no)), k.no);
});
test('her kararda tek hesap veren, elenen seçenek ve kaynak yazar', () => {
  for (const k of Y.kararlar) {
    assert.ok(k.a && !/[,\/]| ve (?!Uyum)/.test(k.a), k.no + ' tek A: ' + k.a);
    assert.ok(k.elenen && k.neden && k.kaynak, k.no);
  }
});
test('hoca kurallarında kaynaksız ve tekrarlı satır yok', () => {
  const l = H.yonerge.concat(H.slayt), no = new Set();
  for (const k of l) { assert.strictEqual(k.length, 5, k[0]); assert.match(k[2], /^(Bölüm \d|H\d+ s\.\d+)/, k[0]); assert.ok(!no.has(k[0])); no.add(k[0]); }
});
