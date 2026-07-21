document.addEventListener("DOMContentLoaded", function () {

    // 🔥 Get admin from localStorage
    const adminData = JSON.parse(localStorage.getItem("admin"));

    const username = adminData ? adminData.username : "Admin";

    const navbarHTML = `
    <nav class="navbar">
        <div class="navbar-brand">Welcome, ${username} 👋</div>

        <div style="margin-left: auto; display: flex; align-items: center; gap: 20px;">

            <a href="#" id="tab-orders" onclick="switchTab('orders')" class="nav-btn active">
                Orders
            </a>

            <a href="#" id="tab-forecast" onclick="switchTab('forecast')" class="nav-btn">
                Forecast
            </a>

            <div class="admin-dropdown" id="adminDropdown">
                <div class="admin-logo" onclick="toggleDropdown()">
                    ${username.charAt(0).toUpperCase()}
                </div>

                <div class="dropdown-menu" id="dropdownMenu">
                    <a href="#" class="dropdown-item">
                        <strong>${username}</strong>
                        <span>${adminData?.branch || ''}</span>
                    </a>

                    <div class="dropdown-divider"></div>

                    <a href="#" class="dropdown-item logout-action" onclick="logout()">Logout</a>
                </div>
            </div>

        </div>
    </nav>
    `;

    document.getElementById("navbar-placeholder").innerHTML = navbarHTML;

    
});