// ================= GLOBAL =================
let menuItems = [];

// ================= FETCH MENU FROM API =================
async function loadMenu() {
  try {
    const res = await fetch("http://127.0.0.1:5000/api/menu");
    const data = await res.json();

    console.log("API Data:", data);

    // Map backend → frontend
    menuItems = data.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image
        ? `http://127.0.0.1:5000/static/${item.image}`
        : "https://plus.unsplash.com/premium_photo-1673105048976-7883bc2462e7"
    }));

    renderMenu();

  } catch (err) {
    console.error("Error loading menu:", err);
  }
}

// ================= RENDER MENU =================
function renderMenu() {
  const menuDiv = document.getElementById("menuItems");
  if (!menuDiv) return;

  menuDiv.innerHTML = "";

  // ✅ LIMIT TO 2 ROWS (8 ITEMS)
  const limitedItems = menuItems.slice(0, 8);

  limitedItems.forEach(item => {
    const card = document.createElement("div");
    card.className = "col-md-3 mb-4";

    card.innerHTML = `
      <div class="card deal-card h-100 mcd-card-mini">
        <div class="mcd-mini-image-wrap">
          <img src="${item.image}" alt="${item.name}" class="mcd-mini-img"
            loading="lazy"
            onerror="this.src='https://plus.unsplash.com/premium_photo-1673105048976-7883bc2462e7'">
        </div>
        <div class="card-body p-3 d-flex flex-column">
          <h6 class="fw-bold text-white mb-2">${item.name}</h6>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <span class="text-yellow fw-bold">₹${item.price}</span>
            <button class="btn btn-order btn-sm px-3 rounded-pill"
              onclick="Cart.add({id: ${item.id}, name: '${item.name}', price: ${item.price}})">
              Add +
            </button>
          </div>
        </div>
      </div>
    `;

    menuDiv.appendChild(card);
  });

  if (menuItems.length === 0) {
    menuDiv.innerHTML = "<p class='text-white'>No items found</p>";
  }
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", () => {
  loadMenu();
});


// ================= ORDER TYPE =================
function setOrder(type, btnElement) {
  const orderInput = document.getElementById('orderType');

  if (orderInput) {
    if (orderInput.tagName === 'INPUT') {
      orderInput.value = type;
    } else {
      orderInput.innerText = type;
    }
  }

  // Remove active from all buttons
  document.querySelectorAll('.btn-toggle')
    .forEach(btn => btn.classList.remove('active'));

  // Add active to clicked button
  if (btnElement) btnElement.classList.add('active');

  console.log("Order Type:", type);
}