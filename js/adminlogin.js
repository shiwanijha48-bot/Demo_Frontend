const admins = [
  { id: "shruti1", password: "s1234" },
  { id: "shiwani2", password: "s9876" },
  { id: "vani3", password: "v1234" },
  { id: "tanisha4", password: "t1234" }
];

function adminLogin(){

  const id = document.getElementById("adminId").value.trim();
  const pass = document.getElementById("adminPass").value.trim();
  const message = document.getElementById("adminMessage");

  const admin = admins.find(
    a => a.id === id && a.password === pass
  );

  if(admin){

    localStorage.setItem("isAdmin", "true");
    localStorage.setItem("adminId", id);

    message.innerText = "Login successful!";

    setTimeout(()=>{
      window.location.href = "admin.html";
    },1000);

  } else {

    message.innerText = "Invalid Admin ID or Password";

  }
}