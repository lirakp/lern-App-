// Bündelt web/ zu einer einzigen offline-fähigen dist/index.html
const fs = require('fs'), path = require('path');
const W = path.join(__dirname, '..', 'web');
let html = fs.readFileSync(path.join(W, 'index.html'), 'utf8');
const fontsCss = fs.readFileSync(path.join(W, 'fonts.css'), 'utf8').replace(/url\(([^)]+)\)/g, (m, f) =>
  `url(data:font/woff2;base64,${fs.readFileSync(path.join(W, f)).toString('base64')})`);
html = html.replace('<link rel="stylesheet" href="fonts.css">', `<style>${fontsCss}</style>`)
  .replace('<link rel="stylesheet" href="app.css">', () => `<style>${fs.readFileSync(path.join(W, 'app.css'), 'utf8')}</style>`)
  .replace(/<script src="([^"]+)"><\/script>/g, (m, f) => `<script>${fs.readFileSync(path.join(W, f), 'utf8').replace(/<\/script/gi, '<\\/script')}</script>`);
fs.mkdirSync(path.join(__dirname, '..', 'dist'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '..', 'dist', 'index.html'), html);
console.log('dist/index.html', (html.length / 1024).toFixed(0) + ' KB');
