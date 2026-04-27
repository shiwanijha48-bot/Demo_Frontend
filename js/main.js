/* ====================== */
/* FEATURED PROPERTIES */
/* ====================== */

const container = document.getElementById("featuredContainer");

if (container) {
  properties.slice(0, 6).forEach(p => {
    container.innerHTML += `
      <div class="property-card">
        <img src="${p.image}" alt="${p.title}">
        <div class="property-info">
          <h3>${p.title}</h3>
          <div class="location">${p.city}</div>
          <div class="price">₹${p.price.toLocaleString()}</div>
          <p>${p.rooms} BHK • ${p.area}</p>
          <a href="property.html?id=${p.id}" class="view-btn">View Details</a>
        </div>
      </div>
    `;
  });
}


/* ====================== */
/* WISHLIST COUNT */
/* ====================== */

function updateWishlistCount() {
  const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
  const countElement = document.getElementById("wishlistCount");
  if (countElement) {
    countElement.innerText = wishlist.length;
  }
}

updateWishlistCount();


/* ====================== */
/* THEME TOGGLE */
/* ====================== */

const toggle = document.getElementById("themeToggle");

if (toggle) {
  toggle.onclick = function () {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem(
      "theme",
      document.body.classList.contains("dark-mode") ? "dark" : "light"
    );
  };
}

/* Apply saved theme on load */
window.addEventListener("load", function () {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }
});