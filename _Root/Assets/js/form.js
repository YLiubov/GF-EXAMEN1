// Ищем форму по id="contact-form"
const form = document.getElementById('contact-form');

// 2. СЛУШАЕМ ОТПРАВКУ ФОРМЫ
form.addEventListener('submit', function (event) {
    // Останавливаем стандартную отправку формы
    event.preventDefault();
    // 3. ПОЛУЧАЕМ ПОЛЯ ФОРМЫ
    const firstName = form.elements['firstname'];
    const lastName  = form.elements['lastname'];
    const email     = form.elements['email'];
    const message   = form.elements['message'];
    // Переменная, которая говорит:
    // "форма правильная или нет"
    let formIsValid = true;
    // Строка для сообщений об ошибках
    let errors = '';
    // 4. СБРАСЫВАЕМ СТАРЫЕ ОШИБКИ

    firstName.style.border = '';
    lastName.style.border = '';
    email.style.border = '';
    message.style.border = '';

    // 5. ПРОВЕРКА ИМЕНИ
    if (firstName.value.trim() === '') {
        formIsValid = false;
        errors += '- Udfyld fornavn\n';
        firstName.style.border = '2px solid red';
    }

    // 6. ПРОВЕРКА ФАМИЛИИ
    if (lastName.value.trim() === '') {
        formIsValid = false;
        errors += '- Udfyld efternavn\n';
        lastName.style.border = '2px solid red';
    }

    // 7. ПРОВЕРКА EMAIL
    if (email.value.trim() === '') {
        formIsValid = false;
        errors += '- Udfyld email\n';
        email.style.border = '2px solid red';
    } else if (!email.value.includes('@')) {
        formIsValid = false;
        errors += '- Email skal indeholde @\n';
        email.style.border = '2px solid red';
    }

    // 8. ПРОВЕРКА СООБЩЕНИЯ
    if (message.value.trim() === '') {
        formIsValid = false;
        errors += '- Skriv en besked\n';
        message.style.border = '2px solid red';
    }

    // 9. ЕСЛИ ЕСТЬ ОШИБКИ
    if (formIsValid === false) {
        alert('Der er fejl i formularen:\n\n' + errors);
        return; // останавливаем выполнение
    }

    // 10. ЕСЛИ ВСЁ ПРАВИЛЬНО
    alert('Tak for din besked!');
    form.reset(); // очищаем форму
});