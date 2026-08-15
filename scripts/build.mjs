import { rm, mkdir, copyFile } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist/src', { recursive: true });
await copyFile('index.html', 'dist/index.html');
await copyFile('src/style.css', 'dist/src/style.css');
await copyFile('src/game.js', 'dist/src/game.js');
console.log('Built Carom to dist/');
