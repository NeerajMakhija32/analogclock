// script.js - analog clock + digital time + theme toggle

(function () {
  const hourEl = document.getElementById('hour');
  const minuteEl = document.getElementById('minute');
  const secondEl = document.getElementById('second');
  const digitalEl = document.getElementById('digital');
  const dateEl = document.getElementById('date');
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  // Initialize theme
  const savedTheme = localStorage.getItem('clockTheme') || 'light';
  if (savedTheme === 'dark') body.classList.add('dark');
  themeToggle.textContent = savedTheme === 'dark' ? 'Light' : 'Dark';

  // Toggle theme
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark');
    const isDark = body.classList.contains('dark');
    themeToggle.textContent = isDark ? 'Light' : 'Dark';
    localStorage.setItem('clockTheme', isDark ? 'dark' : 'light');
  });

  function pad(n) {
    return n < 10 ? '0' + n : n;
  }

  function update() {
    const now = new Date();
    const ms = now.getMilliseconds();
    const sec = now.getSeconds() + ms / 1000;
    const min = now.getMinutes() + sec / 60;
    const hr = now.getHours() % 12 + min / 60;

    hourEl.style.transform = `translateX(-50%) rotate(${hr * 30}deg)`;
    minuteEl.style.transform = `translateX(-50%) rotate(${min * 6}deg)`;
    secondEl.style.transform = `translateX(-50%) rotate(${sec * 6}deg)`;

    digitalEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
    dateEl.textContent = now.toLocaleDateString(undefined, options);

    requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
})();
