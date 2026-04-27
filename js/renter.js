/* ====================== */
/* TAB SYSTEM */
/* ====================== */

function openRenterTab(id) {
  document.querySelectorAll(".renter-tab").forEach(tab => {
    tab.style.display = "none";
  });
  const target = document.getElementById(id);
  if (target) target.style.display = "block";
}


/* ====================== */
/* TOAST */
/* ====================== */

function showToast(msg) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerText = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add("show"), 100);
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 400);
  }, 2500);
}


/* ====================== */
/* GET ALL PROPERTIES */
/* ====================== */

function getAllProperties() {
  const defaultProps = JSON.parse(localStorage.getItem("properties")) || [];
  const ownerProps   = JSON.parse(localStorage.getItem("ownerProperties")) || [];
  return [...defaultProps, ...ownerProps];
}


/* ====================== */
/* LOAD PROPERTIES */
/* ====================== */

function loadProperties(list = getAllProperties()) {
  const container = document.getElementById("propertyContainer");
  if (!container) return;

  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = "<p>No properties found.</p>";
    return;
  }

  list.forEach(p => {
    container.innerHTML += `
      <div class="property-card">
        <img src="${p.image || 'https://via.placeholder.com/300x200?text=No+Image'}" alt="${p.title}">
        <div class="property-info">
          <h3>${p.title}</h3>
          <p>${p.location || p.city}</p>
          <p>${p.type}</p>
          <p class="price">₹${Number(p.price).toLocaleString()}</p>
          <div class="property-buttons">
            <button onclick="viewDetails(${p.id})">View Details</button>
            <button onclick="bookProperty(${p.id})">Book Property</button>
          </div>
        </div>
      </div>
    `;
  });
}


/* ====================== */
/* VIEW DETAILS */
/* ====================== */

function viewDetails(id) {
  window.location.href = "property.html?id=" + id;
}


/* ====================== */
/* FILTER */
/* ====================== */

function filterProperties() {
  const address = (document.getElementById("searchAddress").value || "").toLowerCase();
  const type    = document.getElementById("typeFilter").value;

  const filtered = getAllProperties().filter(p => {
    const matchAddr = (p.location || p.city || "").toLowerCase().includes(address);
    const matchType = type === "" || p.type === type;
    return matchAddr && matchType;
  });

  loadProperties(filtered);
}


/* ====================== */
/* BOOK PROPERTY          */
/* calls booking.js       */
/* ====================== */

function bookProperty(id) {
  createBooking(id);   /* defined in booking.js */
  loadBookings();      /* refresh booking tab immediately */
}


/* ====================== */
/* LOAD BOOKING HISTORY */
/* ====================== */

function loadBookings() {
  const table = document.getElementById("bookingTable");
  if (!table) return;

  table.innerHTML = "";

  const user     = JSON.parse(localStorage.getItem("loggedUser"));
  let bookings   = JSON.parse(localStorage.getItem("bookings")) || [];

  if (user) {
    bookings = bookings.filter(b => String(b.tenantId) === String(user.id));
  }

  if (bookings.length === 0) {
    table.innerHTML = `<tr><td colspan="6" style="text-align:center;">No bookings yet.</td></tr>`;
    return;
  }

  bookings.forEach(b => {
    table.innerHTML += `
      <tr>
        <td>${b.bookingId}</td>
        <td>${b.propertyTitle || b.propertyId}</td>
        <td>${b.tenantName}</td>
        <td>${b.tenantPhone}</td>
        <td>${b.date || "-"}</td>
        <td><span class="status-badge ${b.status.toLowerCase()}">${b.status}</span></td>
      </tr>
    `;
  });
}


/* ====================== */
/* INIT */
/* ====================== */

document.addEventListener("DOMContentLoaded", () => {
  openRenterTab("browseTab");
  loadProperties();
  loadBookings();
});