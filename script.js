const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#enquiry').addEventListener('submit', event => { event.preventDefault(); document.querySelector('#status').textContent = 'Demo only: your enquiry has not been sent or stored. A backend connection is required.'; });
