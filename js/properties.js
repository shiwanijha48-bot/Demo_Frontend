const properties = [

{
  id: 1,
  title: "2BHK Affordable Apartment",
  city: "Bhopal",
  location: "Kolar Road, Bhopal",
  price: 2800000,
  status: "not available",
  rooms: 2, bath: 2, area: "950 sqft",
  type: "Apartment", adType: "For Rent",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543210",
  image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
    "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=800",
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800"
  ],
  description: "This 2BHK apartment is located in the peaceful area of Kolar Road in Bhopal. Ideal for small families looking for an affordable and comfortable home. The property offers well-ventilated rooms with natural sunlight. Nearby you will find schools, hospitals, and grocery stores."
},

{
  id: 2,
  title: "3BHK Family Flat",
  city: "Indore",
  location: "Vijay Nagar, Indore",
  price: 4200000,
  status: "available",
  rooms: 3, bath: 2, area: "1350 sqft",
  type: "Apartment", adType: "For Sale",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543211",
  image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800",
    "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800",
    "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800"
  ],
  description: "This 3BHK flat in Vijay Nagar, Indore is perfect for modern families. Spacious bedrooms with good ventilation and natural lighting. The kitchen is modular and well-designed. Nearby facilities include malls, schools, and hospitals."
},

{
  id: 3,
  title: "2BHK Budget Flat",
  city: "Pune",
  location: "Wakad, Pune",
  price: 3500000,
  status: "not available",
  rooms: 2, bath: 2, area: "900 sqft",
  type: "Apartment", adType: "For Rent",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543212",
  image: "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?w=800",
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
    "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800"
  ],
  description: "This 2BHK budget flat in Wakad, Pune is a great value-for-money option. Ideal for working professionals and small families. Wakad is a rapidly developing locality with excellent connectivity."
},

{
  id: 4,
  title: "3BHK Builder Floor",
  city: "Delhi",
  location: "Dwarka Sector 10",
  price: 5500000,
  status: "available",
  rooms: 3, bath: 3, area: "1200 sqft",
  type: "Builder Floor", adType: "For Sale",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543213",
  image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
  ],
  description: "This 3BHK builder floor in Dwarka Sector 10 offers premium living. Spacious rooms with modern interiors and balconies. Metro connectivity is easily accessible. A perfect home for families seeking comfort in Delhi."
},

{
  id: 5,
  title: "2BHK IT Park Apartment",
  city: "Bangalore",
  location: "Whitefield",
  price: 4800000,
  status: "not available",
  rooms: 2, bath: 2, area: "1000 sqft",
  type: "Apartment", adType: "For Rent",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543214",
  image: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800",
    "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?w=800",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
  ],
  description: "This 2BHK apartment in Whitefield is ideal for IT professionals. Located near major tech parks and offices. The society provides amenities like security and parking."
},

{
  id: 6,
  title: "3BHK Gated Society",
  city: "Hyderabad",
  location: "Gachibowli",
  price: 5200000,
  status: "available",
  rooms: 3, bath: 2, area: "1400 sqft",
  type: "Apartment", adType: "For Sale",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543215",
  image: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800",
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
    "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800"
  ],
  description: "This 3BHK apartment in Gachibowli offers a premium lifestyle in a gated community. The society includes parks, gym, and security services. Nearby IT hubs make it ideal for professionals."
},

{
  id: 7,
  title: "Independent House",
  city: "Jaipur",
  location: "Vaishali Nagar",
  price: 4700000,
  status: "available",
  rooms: 3, bath: 2, area: "1700 sqft",
  type: "House", adType: "For Sale",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543216",
  image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
  ],
  description: "This independent house in Jaipur offers a peaceful lifestyle with a private terrace and parking space. Located in a calm residential neighborhood, suitable for large families."
},

{
  id: 8,
  title: "Modern 2BHK Flat",
  city: "Mumbai",
  location: "Thane",
  price: 8200000,
  status: "not available",
  rooms: 2, bath: 2, area: "900 sqft",
  type: "Apartment", adType: "For Sale",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543217",
  image: "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=800",
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
    "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800"
  ],
  description: "This modern 2BHK flat in Thane offers stylish interiors and a comfortable layout. Excellent connectivity to Mumbai city. Suitable for working professionals and families."
},

{
  id: 9,
  title: "Budget 1BHK Apartment",
  city: "Ahmedabad",
  location: "Satellite Area",
  price: 2100000,
  status: "available",
  rooms: 1, bath: 1, area: "650 sqft",
  type: "Apartment", adType: "For Rent",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543218",
  image: "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?w=800",
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
    "https://images.unsplash.com/photo-1560448075-bb485b067938?w=800"
  ],
  description: "This 1BHK apartment in Ahmedabad is budget-friendly and perfect for individuals or small families. Easy to maintain and cost-effective with good transport connectivity."
},

{
  id: 10,
  title: "3BHK Lake View Apartment",
  city: "Udaipur",
  location: "Fateh Sagar Road",
  price: 5900000,
  status: "available",
  rooms: 3, bath: 2, area: "1500 sqft",
  type: "Apartment", adType: "For Sale",
  ownerId: null, ownerName: "HouseHunt", ownerContact: "9876543219",
  image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600",
  gallery: [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=800",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800"
  ],
  description: "This 3BHK lake view apartment in Udaipur offers scenic beauty near Fateh Sagar Lake. Spacious rooms, modern kitchen, and a peaceful environment. Ideal for luxury living."
}

];

/* Always overwrite so seed data has all fields (no undefined) */
localStorage.setItem("properties", JSON.stringify(properties));