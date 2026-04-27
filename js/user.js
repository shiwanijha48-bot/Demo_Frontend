/* ====================== */
/* CHECK LOGIN STATE */
/* ====================== */

function checkLogin() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  const isAdmin = localStorage.getItem("isAdmin");

  const loginNav = document.getElementById("loginNav");
  const userNav = document.getElementById("userNav");

  if (user) {
    if (loginNav) loginNav.style.display = "none";
    if (userNav) userNav.style.display = "flex";

    const nameBox = document.getElementById("userName");
    if (nameBox) nameBox.innerText = "👤 " + user.name;
  }

  /* Admin page protection */
  if (window.location.pathname.includes("admin.html") && !isAdmin) {
    alert("Access Denied! Please login as admin.");
    window.location.href = "login.html";
  }
}


/* ====================== */
/* LOGOUT */
/* ====================== */

function logoutUser() {
  localStorage.removeItem("loggedUser");
  localStorage.removeItem("isAdmin");
  localStorage.removeItem("adminId");
  alert("Logged Out Successfully");
  window.location.href = "index.html";
}


/* Run on page load */
checkLogin();