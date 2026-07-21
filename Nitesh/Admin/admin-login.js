document.addEventListener('DOMContentLoaded', function () {

    const adminLoginForm = document.getElementById('adminLoginForm');

    adminLoginForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const branch = document.getElementById('branch').value;
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        let isValid = true;

        if (!branch) isValid = false;
        if (!username) isValid = false;
        if (!password) isValid = false;

        if (!isValid) {
            alert("Please fill all fields");
            return;
        }

        // Show loader
        if (window.showFoodLoader) window.showFoodLoader('Authenticating...');

        try {
            const res = await fetch("http://127.0.0.1:5000/api/admin/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    branch: branch,
                    username: username,
                    password: password
                })
            });

            const data = await res.json();

            console.log("Login Response:", data);

            // Hide loader
            if (window.hideFoodLoader) window.hideFoodLoader();

            if (res.ok) {
                // ✅ Save admin session
                localStorage.setItem("admin", JSON.stringify(data.admin));

                // Redirect
                window.location.href = "home.html";

            } else {
                alert(data.message || "Login failed");
            }

        } catch (err) {
            if (window.hideFoodLoader) window.hideFoodLoader();
            console.error("Login Error:", err);
            alert("Server error. Please try again.");
        }
    });

    // Input focus cleanup
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.classList.remove('error');
            const errorMsg = this.nextElementSibling;
            if (errorMsg && errorMsg.classList.contains('error-msg')) {
                errorMsg.style.display = 'none';
            }
        });
    });

});