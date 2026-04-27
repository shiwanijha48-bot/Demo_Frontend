/* ====================== */
/* DISPLAY PROPERTIES */
/* ====================== */

function displayProperties(list) {
  const container = document.getElementById("propertyContainer");
  if (!container) return;

  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="property-card">
        <img src="${p.image}" alt="${p.title}">
        <div class="property-info">
          <h3>${p.title}</h3>
          <p>${p.city}</p>
          <p class="price">₹${p.price.toLocaleString()}</p>
          <p>${p.rooms} BHK • ${p.area}</p>
          <div class="card-btns">
            <a href="property.html?id=${p.id}">
              <button class="view">View</button>
            </a>
            <button onclick="addToWishlist(${p.id})" class="wish">❤️</button>
          </div>
        </div>
      </div>
    `;
  });
}


/* ====================== */
/* SEARCH / FILTER */
/* ====================== */

function searchProperties() {
  const search = document.getElementById("searchInput")
    ? document.getElementById("searchInput").value.toLowerCase()
    : "";
  const maxPrice = document.getElementById("priceFilter")
    ? document.getElementById("priceFilter").value
    : "";
  const minRooms = document.getElementById("roomFilter")
    ? document.getElementById("roomFilter").value
    : "";

  const filtered = properties.filter(p => {
    return (
      (p.city.toLowerCase().includes(search) || p.title.toLowerCase().includes(search)) &&
      (!maxPrice || p.price <= maxPrice) &&
      (!minRooms || p.rooms >= minRooms)
    );
  });

  displayProperties(filtered);
}


/* Run on pages that have a property container */
if (document.getElementById("propertyContainer")) {
  displayProperties(properties);
}