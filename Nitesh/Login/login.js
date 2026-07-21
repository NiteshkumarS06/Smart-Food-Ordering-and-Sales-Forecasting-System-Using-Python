document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateForm()) {
            submitForm();
        }
    });

    function validateForm() {
        let isValid = true;

        if (emailInput.value.trim() === '') {
            setError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(emailInput.value.trim())) {
            setError(emailInput, 'Enter a valid email address');
            isValid = false;
        } else {
            setSuccess(emailInput);
        }

        if (passwordInput.value.trim() === '') {
            setError(passwordInput, 'Password is required');
            isValid = false;
        } else {
            setSuccess(passwordInput);
        }

        return isValid;
    }

    function setError(input, message) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-msg');

        errorDisplay.innerText = message;
        errorDisplay.style.display = 'block';
        input.classList.add('error');
        input.classList.remove('success');
    }

    function setSuccess(input) {
        const formGroup = input.parentElement;
        const errorDisplay = formGroup.querySelector('.error-msg');

        errorDisplay.innerText = '';
        errorDisplay.style.display = 'none';
        input.classList.add('success');
        input.classList.remove('error');
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    async function submitForm() {
    const submitBtn = form.querySelector('.btn-submit');
    const originalText = submitBtn.innerText;

    submitBtn.disabled = true;
    submitBtn.innerText = "Verifying...";

    try {
        const response = await fetch("http://127.0.0.1:5000/api/sign-up", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: emailInput.value.trim(),
                password: passwordInput.value.trim()
            })
        });

        const data = await response.json();

        if (data.message === "Logged in successfully") {
            // alert("Login successful!");

            // OPTIONAL: store login
            localStorage.setItem("userEmail", emailInput.value.trim());

            form.reset();

            // redirect
            window.location.href = "../Home Page/index.html";
        } else {
            alert(data.message);
        }

    } catch (error) {
        console.error(error);
        alert("Server error. Try again!");
    }

    submitBtn.disabled = false;
    submitBtn.innerText = originalText;
}
});
