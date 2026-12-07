const { chromium } = require('playwright');
const path = require('path');
const book = 'M2 5c3-1 7-1 10 1 3-2 7-2 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1z';
const svg = (s) => `<svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}" viewBox="0 0 512 512">
<defs><radialGradient id="g" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#3a2a1b"/><stop offset=".6" stop-color="#160f0a"/><stop offset="1" stop-color="#0b0806"/></radialGradient></defs>
<rect width="512" height="512" rx="112" fill="url(#g)"/>
<rect x="22" y="22" width="468" height="468" rx="94" fill="none" stroke="#9a7c42" stroke-width="7"/>
<rect x="38" y="38" width="436" height="436" rx="80" fill="none" stroke="#5a4626" stroke-width="3"/>
<g transform="translate(106 78) scale(3)">
<path d="M50 3 L94 17 V57 C94 88 73 106 50 114 C27 106 6 88 6 57 V17 Z" fill="#1a130d" stroke="#e3c47e" stroke-width="3.5"/>
<path d="M50 11 L86 23 V57 C86 83 69 98 50 105 C31 98 14 83 14 57 V23 Z" fill="#6e1f24" stroke="#7a6234" stroke-width="1.5"/>
<g transform="translate(24 31) scale(2.17)"><path d="${book}" fill="#e3c47e"/><path d="M11.4 6.5h1.2v13h-1.2z" fill="#6e1f24"/></g>
</g></svg>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const sizes = { mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 };
  for (const [d, s] of Object.entries(sizes)) {
    await p.setViewportSize({ width: s, height: s });
    await p.setContent(`<body style="margin:0;background:transparent">${svg(s)}</body>`);
    await p.screenshot({ path: path.resolve(__dirname, `../android/res/mipmap-${d}/ic_launcher.png`), omitBackground: true });
  }
  await p.setViewportSize({ width: 512, height: 512 });
  await p.setContent(`<body style="margin:0;background:transparent">${svg(512)}</body>`);
  await p.screenshot({ path: path.resolve(__dirname, '../dist/icon-512.png'), omitBackground: true });
  await b.close();
})();
