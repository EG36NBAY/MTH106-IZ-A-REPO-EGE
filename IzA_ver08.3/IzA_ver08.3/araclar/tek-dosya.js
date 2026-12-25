/* tek-dosya.js: index.html içindeki CSS ve JS dosyalarını içine gömer.
   Kullanım: node araclar/tek-dosya.js cikti.html */
const fs = require('fs'), path = require('path');
const kok = path.join(__dirname, '..');
const oku = d => fs.readFileSync(path.join(kok, d), 'utf8');
let html = oku('index.html');
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, (_, d) => '<style>\n' + oku(d) + '\n</style>');
html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, d) => '<script>\n' + oku(d).replace(/<\/script/gi, '<\\/script') + '\n</script>');
const hedef = process.argv[2] || path.join(kok, 'iskoprusu-tek-dosya.html');
fs.writeFileSync(hedef, html);
console.log('Yazıldı:', hedef, Math.round(html.length / 1024) + ' KB');
