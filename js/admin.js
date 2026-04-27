/* ====================== */
/* TAB SYSTEM */
/* ====================== */

function openAdminTab(id) {
  document.querySelectorAll(".admin-tab").forEach(tab => {
    tab.style.display = "none";
  });
  document.getElementById(id).style.display = "block";
}


/* ====================== */
/* STATS */
/* ====================== */

function loadStats() {
  const users      = JSON.parse(localStorage.getItem("users"))           || [];
  const defProps   = JSON.parse(localStorage.getItem("properties"))      || [];
  const ownerProps = JSON.parse(localStorage.getItem("ownerProperties")) || [];
  const bookings   = JSON.parse(localStorage.getItem("bookings"))        || [];

  document.getElementById("totalUsers").innerText      = users.length;
  document.getElementById("totalProperties").innerText = [...defProps, ...ownerProps].length;
  document.getElementById("totalBookings").innerText   = bookings.length;
}


/* ====================== */
/* USERS */
/* ====================== */

function loadUsers() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const table = document.getElementById("usersTable");
  table.innerHTML = "";

  if (users.length === 0) {
    table.innerHTML = `<tr><td colspan="6" style="text-align:center;">No users registered yet.</td></tr>`;
    return;
  }

  users.forEach(u => {
    table.innerHTML += `
      <tr>
        <td>${u.id}</td>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.type || "Renter"}</td>
        <td>${u.owner ? "Yes" : "No"}</td>
        <td>
          <button onclick="grantOwner('${u.id}')">Grant</button>
          <button onclick="removeOwner('${u.id}')">Remove</button>
          <button onclick="deleteUser('${u.id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

function grantOwner(id) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.forEach(u => { if (String(u.id) === String(id)) { u.owner = true; u.type = "Owner"; } });
  localStorage.setItem("users", JSON.stringify(users));
  loadUsers();
}

function removeOwner(id) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.forEach(u => { if (String(u.id) === String(id)) { u.owner = false; u.type = "Renter"; } });
  localStorage.setItem("users", JSON.stringify(users));
  loadUsers();
}

function deleteUser(id) {
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users = users.filter(u => String(u.id) !== String(id));
  localStorage.setItem("users", JSON.stringify(users));
  loadUsers();
  loadStats();
}


/* ====================== */
/* PROPERTIES             */
/* ====================== */

function loadProperties() {
  const defProps   = JSON.parse(localStorage.getItem("properties"))      || [];
  const ownerProps = JSON.parse(localStorage.getItem("ownerProperties")) || [];
  const all        = [...defProps, ...ownerProps];

  const table = document.getElementById("propertiesTable");
  table.innerHTML = "";

  if (all.length === 0) {
    table.innerHTML = `<tr><td colspan="9" style="text-align:center;">No properties found.</td></tr>`;
    return;
  }

  all.forEach(p => {
    table.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.ownerId || "HouseHunt"}</td>
        <td>${p.type || "-"}</td>
        <td>${p.adType || "-"}</td>
        <td>${p.location || p.city || "-"}</td>
        <td>${p.ownerContact || "-"}</td>
        <td>₹${Number(p.price || p.amount || 0).toLocaleString()}</td>
        <td>${p.status || "Available"}</td>
        <td><button onclick="deleteProperty('${p.id}')">Delete</button></td>
      </tr>
    `;
  });
}

function deleteProperty(id) {
  /* Remove from both storages */
  let props = JSON.parse(localStorage.getItem("properties")) || [];
  props = props.filter(p => String(p.id) !== String(id));
  localStorage.setItem("properties", JSON.stringify(props));

  let ownerProps = JSON.parse(localStorage.getItem("ownerProperties")) || [];
  ownerProps = ownerProps.filter(p => String(p.id) !== String(id));
  localStorage.setItem("ownerProperties", JSON.stringify(ownerProps));

  loadProperties();
  loadStats();
}


/* ====================== */
/* BOOKINGS */
/* ====================== */

function loadBookings() {
  const table    = document.getElementById("bookingsTable");
  if (!table) return;

  table.innerHTML = "";
  const bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  if (bookings.length === 0) {
    table.innerHTML = `<tr><td colspan="7" style="text-align:center;">No bookings yet.</td></tr>`;
    return;
  }

  bookings.forEach(b => {
    table.innerHTML += `
      <tr>
        <td>${b.bookingId}</td>
        <td>${b.ownerId || "-"}</td>
        <td>${b.propertyTitle || b.propertyId}</td>
        <td>${b.tenantId || "-"}</td>
        <td>${b.tenantName}</td>
        <td><span class="status-badge ${(b.status || "").toLowerCase()}">${b.status}</span></td>
        <td>
          <button onclick="approveBooking('${b.bookingId}')">Approve</button>
          <button onclick="rejectBooking('${b.bookingId}')">Reject</button>
          <button onclick="deleteBooking('${b.bookingId}')">Delete</button>
        </td>
      </tr>
    `;
  });
}

function approveBooking(id) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.forEach(b => { if (b.bookingId === id) b.status = "Approved"; });
  localStorage.setItem("bookings", JSON.stringify(bookings));
  loadBookings();
  loadStats();
}

function rejectBooking(id) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings.forEach(b => { if (b.bookingId === id) b.status = "Rejected"; });
  localStorage.setItem("bookings", JSON.stringify(bookings));
  loadBookings();
}

function deleteBooking(id) {
  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
  bookings = bookings.filter(b => b.bookingId !== id);
  localStorage.setItem("bookings", JSON.stringify(bookings));
  loadBookings();
  loadStats();
}


/* ====================== */
/* INIT */
/* ====================== */

document.addEventListener("DOMContentLoaded", () => {
  openAdminTab("usersTab");
  loadStats();
  loadUsers();
  loadProperties();
  loadBookings();
});