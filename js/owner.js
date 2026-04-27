/* ====================== */
/* TAB SYSTEM */
/* ====================== */

function openOwnerTab(id) {
  document.querySelectorAll(".owner-tab").forEach(tab => {
    tab.style.display = "none";
  });
  const target = document.getElementById(id);
  if (target) target.style.display = "block";
}


/* ====================== */
/* ADD PROPERTY           */
/* reads all form fields  */
/* ====================== */

function addProperty() {
  const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
  if (!loggedUser) {
    alert("Please login first.");
    window.location.href = "login.html";
    return;
  }

  const title    = document.getElementById("title").value.trim();
  const city     = document.getElementById("city").value.trim();
  const price    = document.getElementById("price").value.trim();
  const rooms    = document.getElementById("rooms").value.trim();
  const area     = document.getElementById("area").value.trim();
  const type     = document.getElementById("ptype").value;
  const adType   = document.getElementById("adtype").value;
  const contact  = document.getElementById("contact").value.trim();
  const details  = document.getElementById("details").value.trim();

  if (!title || !city || !price) {
    alert("Please fill in at least Title, City, and Price.");
    return;
  }

  /* Handle image upload */
  const imageInput = document.getElementById("image");
  const file = imageInput && imageInput.files[0];

  function saveProperty(imageData) {
    const property = {
      id:           Date.now(),
      title:        title,
      city:         city,
      location:     city,
      price:        Number(price),
      amount:       Number(price),
      rooms:        rooms,
      bath:         "",
      area:         area,
      type:         type,
      adType:       adType,
      status:       "Available",
      ownerId:      loggedUser.id,
      ownerName:    loggedUser.name,
      ownerContact: contact,
      description:  details,
      image:        imageData || "",
      gallery:      imageData ? [imageData] : []
    };

    let properties = JSON.parse(localStorage.getItem("properties")) || [];
    properties.push(property);
    localStorage.setItem("properties", JSON.stringify(properties));

    alert("Property Added Successfully!");

    /* Reset form */
    ["title","city","price","rooms","area","contact","details"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = "";
    });
    if (imageInput) imageInput.value = "";

    loadOwnerProperties();
    openOwnerTab("allProperties");
  }

  if (file) {
    const reader = new FileReader();
    reader.onload = e => saveProperty(e.target.result);
    reader.readAsDataURL(file);
  } else {
    saveProperty("");
  }
}


/* ====================== */
/* LOAD OWNER PROPERTIES */
/* ====================== */

function loadOwnerProperties() {
  const table = document.getElementById("ownerPropertyTable");
  if (!table) return;

  table.innerHTML = "";

  const user = JSON.parse(localStorage.getItem("loggedUser"));
  if (!user) return;

  const defProps   = JSON.parse(localStorage.getItem("properties"))      || [];
  const ownerProps = JSON.parse(localStorage.getItem("ownerProperties")) || [];
  let all = [...defProps, ...ownerProps].filter(p => String(p.ownerId) === String(user.id));

  if (all.length === 0) {
    table.innerHTML = `<tr><td colspan="8" style="text-align:center;">No properties added yet.</td></tr>`;
    return;
  }

  all.forEach(p => {
    table.innerHTML += `
      <tr>
        <td>${p.id}</td>
        <td>${p.type}</td>
        <td>${p.adType || "-"}</td>
        <td>${p.location || p.city}</td>
        <td>${p.ownerContact || "-"}</td>
        <td>₹${Number(p.price || p.amount || 0).toLocaleString()}</td>
        <td>${p.status}</td>
        <td><button onclick="deleteProperty('${p.id}')">Delete</button></td>
      </tr>
    `;
  });
}


/* ====================== */
/* DELETE PROPERTY */
/* ====================== */

function deleteProperty(id) {
  let props = JSON.parse(localStorage.getItem("properties")) || [];
  props = props.filter(p => String(p.id) !== String(id));
  localStorage.setItem("properties", JSON.stringify(props));

  let ownerProps = JSON.parse(localStorage.getItem("ownerProperties")) || [];
  ownerProps = ownerProps.filter(p => String(p.id) !== String(id));
  localStorage.setItem("ownerProperties", JSON.stringify(ownerProps));

  loadOwnerProperties();
}


/* ====================== */
/* LOAD OWNER BOOKINGS */
/* ====================== */

function loadBookings() {
  const table = document.getElementById("bookingTable");
  if (!table) return;

  table.innerHTML = "";

  const user = JSON.parse(localStorage.getItem("loggedUser"));
  if (!user) return;

  /* Get owner's property IDs */
  const defProps   = JSON.parse(localStorage.getItem("properties"))      || [];
  const ownerProps = JSON.parse(localStorage.getItem("ownerProperties")) || [];
  const myPropIds  = [...defProps, ...ownerProps]
    .filter(p => String(p.ownerId) === String(user.id))
    .map(p => String(p.id));

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  /* Show bookings for this owner's properties OR directly matched by ownerId */
  bookings = bookings.filter(b =>
    String(b.ownerId) === String(user.id) || myPropIds.includes(String(b.propertyId))
  );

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
        <td><span class="status-badge ${(b.status || "").toLowerCase()}">${b.status}</span></td>
      </tr>
    `;
  });
}


/* ====================== */
/* INIT */
/* ====================== */

document.addEventListener("DOMContentLoaded", () => {
  openOwnerTab("addProperty");
  loadOwnerProperties();
  loadBookings();
});