/* ====================== */
/* IMAGE PREVIEW */
/* ====================== */

const form = document.getElementById("propertyForm");
const preview = document.getElementById("preview");

let uploadedImages = [];

const imageInput = document.getElementById("images");
if (imageInput) {
  imageInput.addEventListener("change", function () {
    preview.innerHTML = "";
    uploadedImages = [];

    for (let file of this.files) {
      const reader = new FileReader();
      reader.onload = function (e) {
        uploadedImages.push(e.target.result);
        const img = document.createElement("img");
        img.src = e.target.result;
        preview.appendChild(img);
      };
      reader.readAsDataURL(file);
    }
  });
}


/* ====================== */
/* FORM SUBMIT */
/* ====================== */

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    if (!loggedUser) {
      alert("Please login first");
      window.location.href = "login.html";
      return;
    }

    const newProperty = {
      id: Date.now(),

      title: document.getElementById("title").value,
      city: document.getElementById("city").value,
      location: document.getElementById("city").value,

      type: document.getElementById("type").value,
      adType: document.getElementById("status").value,

      rooms: document.getElementById("rooms").value,
      bath: "",
      area: document.getElementById("area").value,

      price: Number(document.getElementById("price").value),
      amount: Number(document.getElementById("price").value),

      status: "Available",

      ownerId: loggedUser.id,
      ownerName: document.getElementById("ownerName").value || loggedUser.name,
      ownerContact: document.getElementById("ownerPhone").value,
      ownerEmail: document.getElementById("ownerEmail").value,

      address: document.getElementById("address").value,
      description: document.getElementById("desc").value,

      image: uploadedImages[0] || "",
      gallery: uploadedImages.length > 0 ? uploadedImages : [""]
    };

    /* SAVE TO LOCALSTORAGE */
    let properties = JSON.parse(localStorage.getItem("properties")) || [];
    properties.push(newProperty);
    localStorage.setItem("properties", JSON.stringify(properties));

    alert("Property Added Successfully!");

    form.reset();
    preview.innerHTML = "";
    uploadedImages = [];
  });
}