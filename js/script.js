const bttn = document.body.querySelector("#mode");
const bd = document.body;

bttn.addEventListener('click', () => {
    bd.classList.toggle('dark');
    localStorage.setItem('theme', bd.classList.contains('dark')?'dark':'light');
    bttn.textContent = bd.classList.contains('dark')?'Light':'Dark';
});

if (localStorage.getItem('theme') === 'dark'){
    bd.classList.add('dark');
    bttn.textContent = 'Light';
}