// Интерактив для кнопки "read..."
document.addEventListener('DOMContentLoaded', function () {
    const readBtn = document.getElementById('readMoreBtn');

    readBtn.addEventListener('click', function () {
        alert('Подробнее о турах «Вершина»: мы проводим походы каждые выходные! Свяжитесь с нами для бронирования.');
    });
});