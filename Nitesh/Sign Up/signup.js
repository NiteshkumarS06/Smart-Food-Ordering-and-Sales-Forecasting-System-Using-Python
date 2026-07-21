document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('signupForm');
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateForm()) {
            submitForm();
        }
    });

    // Real-time validation for confirm password
    confirmPasswordInput.addEventListener('input', () => {
        if (passwordInput.value !== confirmPasswordInput.value) {
            setError(confirmPasswordInput, 'Passwords do not match');
        } else {
            setSuccess(confirmPasswordInput);
        }
    });

    function validateForm() {
        let isValid = true;

        if (nameInput.value.trim() === '') {
            setError(nameInput, 'Name is required');
            isValid = false;
        } else {
            setSuccess(nameInput);
        }

        if (phoneInput.value.trim() === '') {
            setError(phoneInput, 'Phone number is required');
            isValid = false;
        } else if (!/^\d{10}$/.test(phoneInput.value.trim())) {
            setError(phoneInput, 'Enter a valid 10-digit phone number');
            isValid = false;
        } else {
            setSuccess(phoneInput);
        }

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
        } else if (passwordInput.value.length < 6) {
            setError(passwordInput, 'Password must be at least 6 characters');
            isValid = false;
        } else {
            setSuccess(passwordInput);
        }

        if (confirmPasswordInput.value.trim() === '') {
            setError(confirmPasswordInput, 'Confirm password is required');
            isValid = false;
        } else if (passwordInput.value !== confirmPasswordInput.value) {
            setError(confirmPasswordInput, 'Passwords do not match');
            isValid = false;
        } else {
            setSuccess(confirmPasswordInput);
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
    submitBtn.innerText = "Creating Account...";

    try {
        const response = await fetch("http://127.0.0.1:5000/api/sign-in", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: nameInput.value.trim(),
                phone: phoneInput.value.trim(),
                email: emailInput.value.trim(),
                password: passwordInput.value.trim()
            })
        });

        const data = await response.json();

        if (data.message === "User created") {
            // alert("Account created successfully!");
            form.reset();

            // redirect
            window.location.href = "../Login/login.html";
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
