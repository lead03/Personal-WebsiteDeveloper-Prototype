// Muestra en el modal la captura sobre la que se hizo clic
document.getElementById('captureModal').addEventListener('show.bs.modal', function (event) {
    const { capture, title } = event.relatedTarget.dataset;
    document.getElementById('captureTitle').textContent = title;

    const image = document.getElementById('captureImage');
    image.src = capture;
    image.alt = 'Screenshot of ' + title;
});
