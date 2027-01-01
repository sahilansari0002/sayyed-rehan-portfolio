import { copyFileSync, cpSync, mkdirSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
copyFileSync('index.html', 'dist/index.html');
for (const name of ['style.css', 'motion.js', 'assets']) {
  cpSync('public/' + name, 'dist/' + name, { recursive: true });
}
