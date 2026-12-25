const { test } = require('node:test'), assert = require('node:assert');
['metin', 'gosterge', 'test-modu'].forEach(d => require('../js/' + d + '.js'));
const T = globalThis.IZA.test;
test('test modu yorum üretmez: yazılmayan her yer "yazılmadı" kalır', () => {
  T.sil(); T.basla(0); T.GOREV.forEach((g, i) => T.bitir(i === 1 ? 'takıldı' : 'yaptı', (i + 1) * 60000)); const k = T.veri().kisiler[0], d = T.dokum(k);
  assert.strictEqual((d.match(/yazılmadı/g) || []).length, 6); assert.match(d, /Görev 2 \(İşveren\): takıldı, 1 dk 0 sn/); assert.ok(k.bitti);
});
test('test modu: yarıda bırakılan test kayda girmez', () => { T.sil(); T.basla(0); T.bitir('yaptı', 1000); T.vazgec(); assert.strictEqual(T.veri().kisiler.length, 0); assert.strictEqual(T.serit(), ''); });
test('test modu görevleri belgedekiyle aynıdır', () => { const b = require('fs').readFileSync(require('path').join(__dirname, '../docs/test-gorevleri.md'), 'utf8'); T.GOREV.forEach(g => assert.ok(b.includes(g.metin.replace(/ Neden öyle.*/, '').replace(/ Söylenen.*/, '')), g.metin)); });
