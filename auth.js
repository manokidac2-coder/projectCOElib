document.addEventListener('DOMContentLoaded', function () {
    const LOCAL_STORAGE_USERS = 'studentWorkplaceUsers';
    const LOCAL_STORAGE_CURRENT_USER = 'studentWorkplaceCurrentUser';
    const loginForm = document.getElementById('auth-login-form');
    const registerForm = document.getElementById('auth-register-form');
    const authToggleLink = document.getElementById('auth-toggle-link');
    const authMessage = document.getElementById('auth-message');
    const authFormTitle = document.getElementById('auth-form-title');
    const authFooterText = document.getElementById('auth-footer-text');
    const authAdminNote = document.getElementById('auth-admin-note');
    const seedAdmins = [
        { username: '@Matt', password: 'Panahon', role: 'ADMIN', name: 'Engr. Rssll', discipline: 'EE', createdAt: new Date().toLocaleDateString() },
        { username: 'Manoki', password: 'Manoki.24', role: 'ADMIN', name: 'Manoki', discipline: 'EE', createdAt: new Date().toLocaleDateString() }
    ];

    const seedStudents = [
        { username: '@panahon', password: 'student123', role: 'STUDENT', name: 'Matt Rivera', discipline: 'EE', createdAt: new Date().toLocaleDateString() },
    ];

    function getUsers() {
        const stored = localStorage.getItem(LOCAL_STORAGE_USERS);
        if (!stored) return [];
        try {
            return JSON.parse(stored);
        } catch (error) {
            console.error('Unable to parse stored users:', error);
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(LOCAL_STORAGE_USERS, JSON.stringify(users));
    }

    function initUsers() {
        const users = getUsers();
        const initialAccounts = [...seedAdmins, ...seedStudents];
        const mergedUsers = [...users];

        initialAccounts.forEach(account => {
            const exists = mergedUsers.some(user => user.username.toLowerCase() === account.username.toLowerCase());
            if (!exists) {
                mergedUsers.push(account);
            }
        });

        if (mergedUsers.length !== users.length || users.length === 0) {
            saveUsers(mergedUsers);
        }

        return mergedUsers;
    }

    function setMessage(message, isError = false) {
        if (!authMessage) return;
        authMessage.textContent = message;
        authMessage.style.color = isError ? '#f87171' : '#86efac';
    }

    function showLogin() {
        if (loginForm) loginForm.classList.remove('hidden');
        if (registerForm) {
            registerForm.classList.add('hidden');
            registerForm.hidden = true;
        }
        if (authFormTitle) authFormTitle.textContent = 'Login';
        if (authFooterText) authFooterText.textContent = 'Need an account?';
        if (authToggleLink) authToggleLink.textContent = 'Ask an admin';
        if (authAdminNote) authAdminNote.hidden = false;
        setMessage('');
    }

    function showRegister() {
        showLogin();
        setMessage('Accounts can only be created by admins.', true);
    }

    function redirectIfLoggedIn() {
        const currentUser = JSON.parse(localStorage.getItem(LOCAL_STORAGE_CURRENT_USER) || 'null');
        if (currentUser) {
            window.location.href = 'index.html';
        }
    }

    redirectIfLoggedIn();
    initUsers();

    authToggleLink?.addEventListener('click', function (event) {
        event.preventDefault();
        showRegister();
    });

    loginForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        const username = document.getElementById('login-username-input')?.value.trim();
        const password = document.getElementById('login-password-input')?.value.trim();
        if (!username || !password) {
            setMessage('Enter both username and password.', true);
            return;
        }

        const users = getUsers();
        const matched = users.find(user => user.username.toLowerCase() === username.toLowerCase() && user.password === password);
        if (!matched) {
            setMessage('Invalid username or password.', true);
            return;
        }

        localStorage.setItem(LOCAL_STORAGE_CURRENT_USER, JSON.stringify(matched));
        window.location.href = 'index.html';
    });

    registerForm?.addEventListener('submit', function (event) {
        event.preventDefault();
        setMessage('Accounts can only be created by admins.', true);
    });
});
