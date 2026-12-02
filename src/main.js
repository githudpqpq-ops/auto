import './style.css';

document.querySelector('#app').innerHTML = `
  <main class="page">
    <section class="hero">
      <span class="tag">ПРАКТИЧЕСКАЯ РАБОТА 3.1.60</span>
      <h1>Автоматическое обновление веб-проекта</h1>
      <p class="lead">Теперь сайт автоматически собирается и публикуется на GitHub Pages после каждого push в ветку main.</p>
      <div class="status"><span class="dot"></span> CI/CD настроен · GitHub Actions</div>
    </section>
    <section class="cards">
      <article><b>01</b><h2>Commit и Push</h2><p>Изменения сохраняются в Git и отправляются в основную ветку репозитория.</p></article>
      <article><b>02</b><h2>Build</h2><p>GitHub Actions устанавливает зависимости и автоматически собирает сайт.</p></article>
      <article><b>03</b><h2>Deploy</h2><p>Готовая сборка публикуется на GitHub Pages без ручной загрузки файлов.</p></article>
    </section>
    <footer>Практическая работа 3.1.60 · GitHub Actions · CI/CD · GitHub Pages</footer>
  </main>
`;
