// Renders estate-drawing.html to a video, frame by frame, piping PNGs into ffmpeg.
// Usage: node render-drawing.cjs <out.mp4> <seconds> [fps]
// Requires Playwright (Chromium) and ffmpeg.
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
(async () => {
  const [out, seconds, fps = '25'] = process.argv.slice(2);
  const frames = Math.round(+seconds * +fps);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 1800 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'estate-drawing.html'));
  await page.waitForFunction(() => document.getElementById('photo').complete);
  await page.evaluate(() => document.fonts.ready);
  const ff = spawn('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', fps, '-i', '-',
    '-c:v', 'libx264', '-crf', '12', '-preset', 'fast', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < frames; f++) {
    await page.evaluate((t) => window.setT(t), f / +fps);
    const buf = await page.screenshot({ type: 'png' });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((r) => ff.on('close', r));
  await browser.close();
})();
