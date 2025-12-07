const loginButton = document.getElementById('login-button');

if (loginButton){
    loginButton.addEventListener('click', (event) => {
        event.preventDefault();

        const usernameInput = document.getElementById('login-username').value.trim();
        const passwordInput = document.getElementById('login-password').value.trim();

        const savedUserJSON = localStorage.getItem('exactWeatherUser');

        if(!savedUserJSON){
            alert("Your account was not found. Please sign up first.");
            window.location.href = 'index.html';
            return;
        }

        const savedUser = JSON.parse(savedUserJSON);

        if(
            usernameInput === savedUser.username &&
            passwordInput === savedUser.password
        ) {
            localStorage.setItem('exactWeatherLoggedIn', 'true');
            window.location.href = 'api.html';
        } else {
            alert('Wrong username or password.');
        }
    })
}