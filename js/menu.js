const burgerButton = document.querySelector('.header_burger');
const headerMenu = document.querySelector('.header_menu');
const navLinks = document.querySelectorAll('.header_text');

burgerButton.addEventListener('click', () => {
    const isOpen = headerMenu.classList.toggle('is_open');
    burgerButton.classList.toggle('is_active');
    document.body.classList.toggle('menu_open');
    burgerButton.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        headerMenu.classList.remove('is_open');
        burgerButton.classList.remove('is_active');
        document.body.classList.remove('menu_open');
        burgerButton.setAttribute('aria-expanded', 'false');
    });
});