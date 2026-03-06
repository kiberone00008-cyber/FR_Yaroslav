// script.js

function generate() {
    // Получаем элементы
    const nameInput = document.getElementById('name');
    const roleSelect = document.getElementById('role');
    const outputDiv = document.getElementById('output');

    // Получаем значение имени (обрезаем пробелы)
    let name = nameInput.value.trim();

    // Если имя не введено, используем заменитель
    if (name === '') {
        name = 'дорогая';
    }

    // Получаем выбранную роль
    const role = roleSelect.value; // 'мама' или 'сестра'

    // Определяем обращение в зависимости от роли
    let roleAddress = '';
    if (role === 'мама') {
        roleAddress = 'мамочка';
    } else if (role === 'сестра') {
        roleAddress = 'сестрёнка';
    } else {
        roleAddress = 'родная'; // на всякий случай
    }

    // Массивы пожеланий (можно добавить ещё)
    const wishes = [
        'счастья безграничного',
        'здоровья крепкого',
        'улыбок искренних',
        'цветов красивых',
        'весеннего настроения',
        'тепла и уюта',
        'исполнения всех мечт',
        'радости каждый день',
        'любви и добра',
        'лёгкости и вдохновения'
    ];

    // Выбираем случайные 4 пожелания (чтобы каждый раз было немного по-разному)
    // Перемешаем массив и возьмём первые 4
    const shuffled = wishes.sort(() => 0.5 - Math.random());
    const selectedWishes = shuffled.slice(0, 4);

    // Формируем текст поздравления
    let greeting = `🌸 С 8 марта, ${name}! 🌸\n\n`;
    greeting += `Дорогая ${roleAddress}!\n`;
    greeting += `Поздравляю тебя с Международным женским днём! Желаю тебе:\n`;
    
    // Добавляем выбранные пожелания с эмодзи
    selectedWishes.forEach((wish, index) => {
        greeting += `✨ ${wish}`;
        if (index < selectedWishes.length - 1) greeting += ',\n';
        else greeting += '.\n';
    });

    greeting += `\nПусть этот весенний день подарит тебе море нежности и тепла! 💐`;

    // Вставляем текст в output
    outputDiv.textContent = greeting; // используем textContent, чтобы не интерпретировать как HTML

    // Небольшая анимация (добавляем класс, но можно и так)
    outputDiv.style.opacity = '0.9'; // если вдруг нужно
}

// Для красоты можно вызвать generate() один раз при загрузке, чтобы показать пример
// Но это не обязательно. Раскомментируйте следующую строку, если хотите предзаполнение:
// window.onload = generate;