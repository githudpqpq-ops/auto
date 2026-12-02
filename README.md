# Практическая работа 3.1.60
## Автоматическое обновление опубликованного веб-проекта

Учебный веб-проект демонстрирует автоматическую сборку и публикацию сайта с помощью GitHub Actions и GitHub Pages.

### Как работает автоматизация
1. Разработчик изменяет файлы проекта.
2. Изменения отправляются командой `git push` в ветку `main`.
3. GitHub Actions автоматически запускает Workflow из `.github/workflows/deploy.yml`.
4. Node.js устанавливает зависимости и выполняет `npm run build`.
5. Готовая папка `dist/` загружается как Pages artifact.
6. Отдельная задача deploy публикует сайт на GitHub Pages.

### Триггеры
- `push` в ветку `main` — автоматическая сборка и публикация.
- `workflow_dispatch` — ручной запуск из вкладки Actions.

Изменения в других ветках не публикуются в production, поскольку push-триггер ограничен веткой `main`.

### Защита публикации
- `needs: build` — публикация запускается только после успешной сборки.
- `concurrency` — отменяет устаревший параллельный запуск публикации.
- `permissions` — задаёт необходимые права для GitHub Pages и OIDC.

### Структура проекта
- `index.html` — главная HTML-страница.
- `src/main.js` — содержимое страницы.
- `src/style.css` — стили.
- `vite.config.js` — базовый путь для публикации в репозитории `auto`.
- `package.json` — команды и зависимости.
- `.github/workflows/deploy.yml` — сценарий CI/CD.

### Локальный запуск
Требуется Node.js 22.

```bash
npm install
npm run dev
```

Проверка production-сборки:

```bash
npm run build
npm run preview
```

### Проверка результата
Откройте вкладку **Actions** репозитория, выберите Workflow **Build and deploy website to GitHub Pages** и убедитесь, что задачи `build` и `deploy` завершились успешно.

После успешной публикации сайт будет доступен по адресу:
https://githudpqpq-ops.github.io/auto/

### Важное замечание
Для публикации репозиторий должен разрешать GitHub Actions в разделе **Settings → Pages → Build and deployment → Source**. Выберите **GitHub Actions**, если этот источник ещё не установлен.
