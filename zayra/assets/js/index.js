// password view javascript
const passwordInput = document.getElementById('password');
    const toggleButton = document.getElementById('togglePassword');

    toggleButton.addEventListener('click', function () {
        if (passwordInput.type === 'password') {
            passwordInput.type = 'text';
            toggleButton.textContent = '🐵'; // Change icon/text when showing password
        } else {
            passwordInput.type = 'password';
            toggleButton.textContent = '🙈'; // Change icon/text when hiding password
        }
    });

// header accont open popup
// Get elements








