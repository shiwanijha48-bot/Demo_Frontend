/* ====================== */
/* CENTRAL BOOKING HANDLER */
/* ====================== */

function createBooking(propertyId) {
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  if (!user) {
    alert("Please login first to book a property.");
    window.location.href = "login.html";
    return;
  }

  let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

  /* Prevent duplicate booking */
  const exists = bookings.find(
    b => String(b.propertyId) === String(propertyId) && String(b.tenantId) === String(user.id)
  );

  if (exists) {
    alert("You have already booked this property!");
    return;
  }

  /* Find property from both arrays */
  const defaultProps = JSON.parse(localStorage.getItem("properties")) || [];
  const ownerProps   = JSON.parse(localStorage.getItem("ownerProperties")) || [];
  const allProps     = [...defaultProps, ...ownerProps];
  const property     = allProps.find(p => String(p.id) === String(propertyId));

  const booking = {
    bookingId:   "BK" + Date.now(),
    propertyId:  String(propertyId),
    propertyTitle: property ? property.title : "Unknown",

    ownerId:     property ? property.ownerId : null,

    tenantId:    String(user.id),
    tenantName:  user.name,
    tenantPhone: user.phone || "N/A",

    status: "Pending",
    date:   new Date().toLocaleDateString("en-IN")
  };

  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  alert("Booking Successful! Status: Pending");
}