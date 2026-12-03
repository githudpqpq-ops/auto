import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('главная HTML-страница содержит точку входа приложения', async () => {
  const html = await readFile('index.html', 'utf8');
  assert.match(html, /<div[^>]+id=["']app["']/i);
});

test('главный модуль содержит заголовок учебного сайта', async () => {
  const source = await readFile('src/main.js', 'utf8');
  assert.match(source, /Автоматическое обновление веб-проекта/);
});

test('проект содержит команду production-сборки', async () => {
  const pkg = JSON.parse(await readFile('package.json', 'utf8'));
  assert.equal(pkg.scripts.build, 'vite build');
});
