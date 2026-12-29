const el = document.body.querySelector("#mode");
const bd = document.body;
el.addEventListener('click', () => {
    bd.classList.toggle('dark');
    el.textContent = bd.classList.contains('dark')?'Light':'Dark';
});