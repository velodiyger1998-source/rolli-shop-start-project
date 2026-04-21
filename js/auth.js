const loginForm = document.querySelector('#login-form');
const authBlock = document.querySelector('#auth-container');
const headerUser = document.querySelector('#header-user');
const orderNameInput = document.querySelector('#order-name');
const passwordInput = document.querySelector('#password');
const togglePassword = document.querySelector('#togglePassword');
const rememberCheckbox = document.querySelector('#rememberMe');


let currentMode = 'login';

togglePassword.addEventListener('click', () => {
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    
    // Меняем прозрачность: яркий — пароль видно, тусклый — скрыт
    togglePassword.style.opacity = type === 'password' ? '0.3' : '1';
});






// 2. Переключение Вход/Регистрация
window.switchAuth = function(type) {
    currentMode = type;
    const title = document.querySelector('#auth-title');
    const btn = document.querySelector('#auth-submit-btn');
    const emailField = document.querySelector('#user-email');
    const tabs = document.querySelectorAll('.auth-tab');

    tabs.forEach(tab => tab.classList.toggle('active', 
        (type === 'login' && tab.innerText === 'Вход') || (type === 'register' && tab.innerText === 'Регистрация')
    ));

    if (type === 'register') {
        title.innerText = 'Создать аккаунт';
        btn.innerText = 'Зарегистрироваться';
        emailField.classList.remove('d-none');
    } else {
        title.innerText = 'С возвращением!';
        btn.innerText = 'Войти';
        emailField.classList.add('d-none');
    }
}

// 3. Логика формы
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const login = document.querySelector('#username').value;
    const pass = passwordInput.value;
    let users = JSON.parse(localStorage.getItem('users')) || [];

    if (currentMode === 'register') {
        if (users.some(u => u.login === login)) return alert('Логин занят!');
        users.push({ login, pass });
        localStorage.setItem('users', JSON.stringify(users));
        alert('Регистрация успешна! Войдите в аккаунт.');
        switchAuth('login');
    } else {
        // Логика "Запомнить меня"
        if (rememberCheckbox && rememberCheckbox.checked) {
            localStorage.setItem('rememberedLogin', login);
            localStorage.setItem('rememberedPass', pass);
        } else {
            localStorage.removeItem('rememberedLogin');
            localStorage.removeItem('rememberedPass');
        }

        const user = users.find(u => u.login === login && u.pass === pass);
        if (user) {
            localStorage.setItem('currentUser', login);
            showLoggedIn(login);
        } else {
            alert('Неверный логин или пароль!');
        }
    }
});


// 4. Функция после входа
function showLoggedIn(name) {
    // 1. Скрываем блок авторизации на странице
    const authBlock = document.querySelector('#auth-container');
    if (authBlock) authBlock.classList.add('d-none');

    // 2. Выводим имя в правый верхний угол
    const headerUser = document.querySelector('#header-user');
    if (headerUser) {
        headerUser.innerHTML = `
            Вошли как: <span>${name}</span>
            <button onclick="logout()" class="btn-logout">Выйти</button>
        `;
    }

    // 3. Автозаполнение имени в форме заказа
    const orderNameInput = document.querySelector('#order-name');
    if (orderNameInput) orderNameInput.value = name;
}

// Глобальная функция выхода
window.logout = function() {
    localStorage.removeItem('currentUser');
    location.reload();
}


// Автоподстановка пароля при вводе логина
const usernameInput = document.querySelector('#username');

usernameInput.addEventListener('input', () => {
    const currentLogin = usernameInput.value.trim();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const foundUser = users.find(user => user.login === currentLogin);

    if (foundUser) {
        // Если логин совпал с базой — подставляем пароль
        passwordInput.value = foundUser.pass;
        if (rememberCheckbox) rememberCheckbox.checked = true;
        console.log('Пароль найден и подставлен автоматически');
    } else {
        // Если логин не найден (пользователь еще пишет или ошибся) — очищаем пароль
        passwordInput.value = '';
    }
});




document.addEventListener('DOMContentLoaded', () => {
    // 1. Сначала проверяем авторизацию (скрывать форму или нет)
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
        showLoggedIn(currentUser);
        // Если пользователь залогинен, поля заполнять не обязательно, выходим
        return; 
    }

    // 2. Если не залогинен, пробуем подставить данные "Запомнить меня"
    const savedLogin = localStorage.getItem('rememberedLogin');
    const savedPass = localStorage.getItem('rememberedPass');

    // Ищем элементы заново прямо здесь, чтобы не зависеть от глобальных переменных
    const fLogin = document.getElementById('username');
    const fPass = document.getElementById('password');
    const fCheck = document.getElementById('rememberMe');



    if (savedLogin && savedPass) {
        if (fLogin) fLogin.value = savedLogin;
        if (fPass) fPass.value = savedPass;
        if (fCheck) fCheck.checked = true;
        console.log('Данные из памяти установлены в поля');
    }
});
