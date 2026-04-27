/* ====================== */
/* REGISTER USER */
/* ====================== */

function registerUser() {
  const name = document.getElementById("signupName")
    ? document.getElementById("signupName").value.trim()
    : "";
  const email = document.getElementById("signupEmail")
    ? document.getElementById("signupEmail").value.trim()
    : "";
  const phone = document.getElementById("signupPhone")
    ? document.getElementById("signupPhone").value.trim()
    : "";
  const password = document.getElementById("signupPassword")
    ? document.getElementById("signupPassword").value.trim()
    : "";
  const message = document.getElementById("signupMessage");

  if (!name || !email || !phone || !password) {
    if (message) message.innerText = "Please fill all fields.";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];

  const exists = users.find(u => u.email === email);
  if (exists) {
    if (message) message.innerText = "User already exists!";
    return;
  }

  const user = {
    id: Date.now(),
    name: name,
    email: email,
    phone: phone,
    password: password,
    type: "Renter",
    owner: false
  };

  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  if (message) message.innerText = "Account created successfully!";
}