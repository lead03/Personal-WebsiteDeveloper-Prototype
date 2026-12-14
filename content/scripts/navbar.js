// En móvil, cierra el menú desplegable al elegir un link
document.querySelectorAll('#navbarNav a').forEach(function (link) {
    link.addEventListener('click', function () {
        const menu = document.getElementById('navbarNav');
        if (menu.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});
