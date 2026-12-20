// Build a standalone page for static hosting. Run: node build.js
const fs = require('node:fs');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const data = (file, type) => 'data:' + type + ';base64,' + fs.readFileSync(path.join(__dirname, file)).toString('base64');
const script = source => '<script>' + source.replace(/<\/script/gi, '<\\/script') + '</script>';
let html = read('index.html');
html = html.replace('url(assets/montserrat-cyrillic.woff2)', 'url(' + data('assets/montserrat-cyrillic.woff2', 'font/woff2') + ')');
html = html.replace('href="assets/favicon.svg"', 'href="' + data('assets/favicon.svg', 'image/svg+xml') + '"');
html = html.replace('<link rel="stylesheet" href="assets/vendor/lenis.css">', '<style>' + read('assets/vendor/lenis.css') + '</style>');
html = html.replace(/src="(cards\/[\w-]+\.svg)"/g, (_, file) => 'src="' + data(file, 'image/svg+xml') + '"');
for (const file of ['assets/vendor/motion.js', 'assets/vendor/lenis.min.js', 'i18n.js', 'gallery.js', 'app.js']) {
  let source = read(file);
  if (file === 'gallery.js') {
    const images = Object.fromEntries(['card-black.svg', 'card-white.svg'].map(name => [name, data('cards/' + name, 'image/svg+xml')]));
    source = source.replace("var url = FOLDER + info.name.split('/').pop().split('\\\\').pop();",
      'var embedded = ' + JSON.stringify(images) + ';\n    var url = embedded[info.name];');
  }
  html = html.replace('<script src="' + file + '"></script>', () => script(source));
}
fs.mkdirSync(path.join(__dirname, 'publish'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'publish/index.html'), html);
console.log('Created publish/index.html');
