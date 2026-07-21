// ================= GLOBAL =================
let menuItems = [];

const toggleWrapper = document.getElementById('vegToggle');
const menuGrid = document.getElementById('menuGrid');
let currentFilter = 'veg';

// ================= FETCH MENU FROM API =================
async function loadMenuFromAPI() {
    try {
        const res = await fetch("http://127.0.0.1:5000/api/menu");
        const data = await res.json();

        console.log("Menu API:", data);

        // Map backend → frontend
        menuItems = data.map(item => ({
            id: item.id,
            name: item.name,
            description: item.description,
            price: item.price,
            type: item.type,
            image: item.image || "",
            tags: item.tags || []
        }));

        renderMenu();

    } catch (err) {
        console.error("Error loading menu:", err);
    }
}

// ================= RENDER MENU =================
function renderMenu() {
    menuGrid.innerHTML = '';

    const searchInput = document.getElementById('searchInput');
    const searchQuery = searchInput ? searchInput.value.toLowerCase() : '';

    const filteredItems = menuItems.filter(item => {
        let matchesCategory = false;

        if (['veg', 'non-veg'].includes(currentFilter)) {
            matchesCategory = item.type === currentFilter;
        } else {
            matchesCategory = item.tags && item.tags.includes(currentFilter);
        }

        const matchesSearch =
            item.name.toLowerCase().includes(searchQuery) ||
            item.description.toLowerCase().includes(searchQuery);

        return matchesCategory && matchesSearch;
    });

    filteredItems.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'mcd-card';
        card.style.animationDelay = `${index * 0.05}s`;

        // const imageUrl = item.image || "https://plus.unsplash.com/premium_photo-1673105048976-7883bc2462e7";
        const imageUrl = item.image
    ? `http://127.0.0.1:5000/static/${item.image}`
    : "https://plus.unsplash.com/premium_photo-1673105048976-7883bc2462e7";

        const isTopSeller = item.tags.includes('top-sellers');
        const badgeHTML = isTopSeller ? `<div class="mcd-badge-seller">TOP SELLER</div>` : '';
        const typeIcon = item.type === 'veg' ? '🟢' : '🔴';

        card.innerHTML = `<div class="mcd-image-container"> <img src="${imageUrl}" alt="${item.name}" class="mcd-item-image" loading="lazy" onerror="this.src='https://plus.unsplash.com/premium_photo-1673105048976-7883bc2462e7?auto=format&fit=crop&q=80&w=1000'"> ${badgeHTML} </div> <div class="mcd-item-details"> <div class="mcd-type-indicator">${typeIcon} ${item.type.toUpperCase()}</div> <h3 class="mcd-item-name">${item.name}</h3> <p class="mcd-item-desc">${item.description}</p> <div class="mcd-footer"> <div class="mcd-price-tag">₹${item.price}</div> <button class="mcd-add-btn" onclick="Cart.add(menuItems.find(i => i.id === ${item.id}))"> ADD + </button> </div> </div> `;

        menuGrid.appendChild(card);
    });

    if (filteredItems.length === 0) {
        menuGrid.innerHTML = '<p>No items found</p>';
    }
}

// ================= FILTER =================
function setFilter(filterType, btnElement) {

    if (currentFilter === filterType) {
        currentFilter = toggleWrapper.classList.contains('active-non-veg') ? 'non-veg' : 'veg';
        if (btnElement) btnElement.classList.remove('active');
    } else {
        currentFilter = filterType;

        document.querySelectorAll('.filter-btn, .sidebar-item')
            .forEach(btn => btn.classList.remove('active'));

        if (btnElement) btnElement.classList.add('active');
    }

    renderMenu();
}

// ================= TOGGLE =================
function toggleMenuType() {

    document.querySelectorAll('.filter-btn')
        .forEach(btn => btn.classList.remove('active'));

    if (['veg', 'non-veg'].includes(currentFilter)) {
        if (currentFilter === 'veg') {
            currentFilter = 'non-veg';
            toggleWrapper.classList.add('active-non-veg');
        } else {
            currentFilter = 'veg';
            toggleWrapper.classList.remove('active-non-veg');
        }
    } else {
        if (toggleWrapper.classList.contains('active-non-veg')) {
            currentFilter = 'veg';
            toggleWrapper.classList.remove('active-non-veg');
        } else {
            currentFilter = 'non-veg';
            toggleWrapper.classList.add('active-non-veg');
        }
    }

    renderMenu();
}

// ================= SEARCH =================
function filterMenu() {
    renderMenu();
}

// ================= CART =================
function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    console.log("Added to cart:", item);
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
    loadMenuFromAPI();
});