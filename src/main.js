import './style.css';

document.querySelector('#app').innerHTML = `
  <main class="page">
    <section class="hero">
      <span class="tag">ПРАКТИЧЕСКАЯ РАБОТА 3.1.59</span>
      <h1>Автоматическая публикация веб-проекта</h1>
      <p class="lead">Этот учебный сайт собирается автоматически с помощью GitHub Actions.</p>
      <div class="status"><span class="dot"></span> Проект готов к сборке</div>
    </section>
    <section class="cards">
      <article><b>01</b><h2>Build</h2><p>Установка зависимостей и создание готовой версии сайта.</p></article>
      <article><b>02</b><h2>Artifact</h2><p>Сохранение файлов сборки для передачи на следующий этап.</p></article>
      <article><b>03</b><h2>Deploy</h2><p>Публикация артефакта на выбранный хостинг.</p></article>
    </section>
    <footer>Учебный проект · GitHub Actions · CI/CD</footer>
  </main>
`;
