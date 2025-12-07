const signupForm = document.getElementById('signup-form');
const signupButton = document.getElementById('signup-button');

if (signupForm && signupButton){
    signupButton.addEventListener('click', (event) => {
        event.preventDefault();

        const name = document.getElementById('signup-name').value.trim();
        const username = document.getElementById('signup-username').value.trim();
        const password = document.getElementById('signup-password').value.trim();

        if(!name || !username || !password){
            alert('Please fill in all fields.')
        }

        const user = {name, username, password};

        localStorage.setItem('exactWeatherUser', JSON.stringify(user));

        alert('Account created! You can login now.');
        window.location.href = "login.html";
    })
}