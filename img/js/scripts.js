// scripts.js

document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('mouseover', () => {
            link.style.textDecoration = 'underline';
        });

        link.addEventListener('mouseout', () => {
            link.style.textDecoration = 'none';
        });
    });

    console.log("JavaScript carregado com sucesso!");
});
