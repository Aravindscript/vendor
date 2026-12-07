import vendor01Listing from "../assets/sweets/vendors/01-sri-krishna-sweets/listing.png";
import vendor01DetailHero from "../assets/sweets/vendors/01-sri-krishna-sweets/details-hero.jpg";
import vendor01DetailSpeciality from "../assets/sweets/vendors/01-sri-krishna-sweets/details-specialities.jpg";
import vendor01DetailMenu from "../assets/sweets/vendors/01-sri-krishna-sweets/details-menu.jpg";
import vendor02Listing from "../assets/sweets/vendors/02-anandha-bhavan/listing.png";
import vendor02DetailHero from "../assets/sweets/vendors/02-anandha-bhavan/details-hero.jpg";
import vendor02DetailSpeciality from "../assets/sweets/vendors/02-anandha-bhavan/details-specialities.jpg";
import vendor02DetailMenu from "../assets/sweets/vendors/02-anandha-bhavan/details-menu.jpg";
import vendor03Listing from "../assets/sweets/vendors/03-mithai-mansion/listing.png";
import vendor03DetailHero from "../assets/sweets/vendors/03-mithai-mansion/details-hero.jpg";
import vendor03DetailSpeciality from "../assets/sweets/vendors/03-mithai-mansion/details-specialities.jpg";
import vendor03DetailMenu from "../assets/sweets/vendors/03-mithai-mansion/details-menu.jpg";
import vendor04Listing from "../assets/sweets/vendors/04-kongu-crunch/listing.jpeg";
import vendor04DetailHero from "../assets/sweets/vendors/04-kongu-crunch/details-hero.jpg";
import vendor04DetailSpeciality from "../assets/sweets/vendors/04-kongu-crunch/details-specialities.jpg";
import vendor04DetailMenu from "../assets/sweets/vendors/04-kongu-crunch/details-menu.jpg";
import vendor05Listing from "../assets/sweets/vendors/05-sugar-and-spice-studio/listing.jpeg";
import vendor05DetailHero from "../assets/sweets/vendors/05-sugar-and-spice-studio/details-hero.jpg";
import vendor05DetailSpeciality from "../assets/sweets/vendors/05-sugar-and-spice-studio/details-specialities.jpg";
import vendor05DetailMenu from "../assets/sweets/vendors/05-sugar-and-spice-studio/details-menu.jpg";
import vendor06Listing from "../assets/sweets/vendors/06-amma-kadai-snacks/listing.jpeg";
import vendor06DetailHero from "../assets/sweets/vendors/06-amma-kadai-snacks/details-hero.jpg";
import vendor06DetailSpeciality from "../assets/sweets/vendors/06-amma-kadai-snacks/details-specialities.jpg";
import vendor06DetailMenu from "../assets/sweets/vendors/06-amma-kadai-snacks/details-menu.jpg";
import vendor07Listing from "../assets/sweets/vendors/07-royal-treats-confectioners/listing.png";
import vendor07DetailHero from "../assets/sweets/vendors/07-royal-treats-confectioners/details-hero.jpg";
import vendor07DetailSpeciality from "../assets/sweets/vendors/07-royal-treats-confectioners/details-specialities.jpg";
import vendor07DetailMenu from "../assets/sweets/vendors/07-royal-treats-confectioners/details-menu.jpg";
import vendor08Listing from "../assets/sweets/vendors/08-village-mithai-house/listing.jpeg";
import vendor08DetailHero from "../assets/sweets/vendors/08-village-mithai-house/details-hero.jpg";
import vendor08DetailSpeciality from "../assets/sweets/vendors/08-village-mithai-house/details-specialities.jpg";
import vendor08DetailMenu from "../assets/sweets/vendors/08-village-mithai-house/details-menu.jpg";
import vendor09Listing from "../assets/sweets/vendors/09-urban-mithai-co/listing.png";
import vendor09DetailHero from "../assets/sweets/vendors/09-urban-mithai-co/details-hero.jpg";
import vendor09DetailSpeciality from "../assets/sweets/vendors/09-urban-mithai-co/details-specialities.jpg";
import vendor09DetailMenu from "../assets/sweets/vendors/09-urban-mithai-co/details-menu.jpg";
import vendor10Listing from "../assets/sweets/vendors/10-pollachi-palaharam/listing.png";
import vendor10DetailHero from "../assets/sweets/vendors/10-pollachi-palaharam/details-hero.jpg";
import vendor10DetailSpeciality from "../assets/sweets/vendors/10-pollachi-palaharam/details-specialities.jpg";
import vendor10DetailMenu from "../assets/sweets/vendors/10-pollachi-palaharam/details-menu.jpg";

const vendors = [
  {
    id: "sri-krishna-sweets",
    name: "Sri Krishna Sweets",
    tagline: "Traditional favourites, crafted with care",
    category: "Premium Sweets",
    rating: "4.8",
    reviews: 286,
    price: "₹450",
    priceNote: "per kg onwards",
    location: "RS Puram, Coimbatore",
    address: "DB Road, RS Puram, Coimbatore, Tamil Nadu 641002",
    phone: "+91 8072223638",
    hours: "9:00 AM – 10:00 PM",
    years: "25+ years",
    description: "A classic sweet destination for celebrations, family gatherings and wedding orders. Choose from traditional South Indian favourites, festive gift boxes and made-to-order assortments.",
    specialties: ["Mysurpa", "Badam Halwa", "Assorted Sweet Boxes", "Milk Sweets"],
    menu: [{name:"Mysurpa",price:"₹680/kg"},{name:"Badam Halwa",price:"₹900/kg"},{name:"Kaju Katli",price:"₹950/kg"},{name:"Laddu",price:"₹520/kg"}],
    image: vendor01Listing,
    gallery: [vendor01DetailHero, vendor01DetailSpeciality, vendor01DetailMenu],
    map: "Sri Krishna Sweets, DB Road, RS Puram, Coimbatore, Tamil Nadu"
  },
  {
    id: "anandha-bhavan",
    name: "Anandha Bhavan Sweets",
    tagline: "A festive spread for every occasion",
    category: "Traditional Sweets",
    rating: "4.7",
    reviews: 194,
    price: "₹380",
    priceNote: "per kg onwards",
    location: "Gandhipuram, Coimbatore",
    address: "100 Feet Road, Gandhipuram, Coimbatore, Tamil Nadu 641012",
    phone: "+91 8072223618",
    hours: "8:30 AM – 10:30 PM",
    years: "18+ years",
    description: "A celebration-focused sweet counter with traditional recipes, snack varieties and bulk order support for engagements, receptions and family functions.",
    specialties: ["Boondi Laddu", "Jangiri", "Mixture", "Thattai"],
    menu: [{name:"Boondi Laddu",price:"₹420/kg"},{name:"Jangiri",price:"₹460/kg"},{name:"Ribbon Pakoda",price:"₹360/kg"},{name:"Mixture",price:"₹340/kg"}],
    image: vendor02Listing,
    gallery: [vendor02DetailHero, vendor02DetailSpeciality, vendor02DetailMenu],
    map: "100 Feet Road, Gandhipuram, Coimbatore, Tamil Nadu"
  },
  {
    id: "mithai-mansion",
    name: "Mithai Mansion",
    tagline: "Modern mithai with a luxurious touch",
    category: "Luxury Mithai",
    rating: "4.9",
    reviews: 158,
    price: "₹650",
    priceNote: "per kg onwards",
    location: "Race Course, Coimbatore",
    address: "Race Course Road, Gopalapuram, Coimbatore, Tamil Nadu 641018",
    phone: "+91 8072223628",
    hours: "10:00 AM – 10:00 PM",
    years: "12+ years",
    description: "Elegant mithai hampers and premium plated sweets designed for upscale celebrations, corporate gifting and curated dessert tables.",
    specialties: ["Pista Rolls", "Kesar Peda", "Premium Hampers", "Dry Fruit Bites"],
    menu: [{name:"Pista Roll",price:"₹1,100/kg"},{name:"Kesar Peda",price:"₹780/kg"},{name:"Dry Fruit Bites",price:"₹1,250/kg"},{name:"Kaju Katli",price:"₹1,050/kg"}],
    image: vendor03Listing,
    gallery: [vendor03DetailHero, vendor03DetailSpeciality, vendor03DetailMenu],
    map: "Race Course Road, Gopalapuram, Coimbatore, Tamil Nadu"
  },
  {
    id: "kongu-crunch",
    name: "Kongu Crunch",
    tagline: "Crispy snacks, made the Kongu way",
    category: "Snacks & Savouries",
    rating: "4.6",
    reviews: 121,
    price: "₹280",
    priceNote: "per kg onwards",
    location: "Saibaba Colony, Coimbatore",
    address: "NSR Road, Saibaba Colony, Coimbatore, Tamil Nadu 641011",
    phone: "+91 8072223648",
    hours: "9:00 AM – 9:30 PM",
    years: "15+ years",
    description: "A savoury specialist offering fresh batches of traditional snacks for welcome hampers, evening tiffin counters and large celebration orders.",
    specialties: ["Ribbon Pakoda", "Thattai", "Kara Sev", "Butter Murukku"],
    menu: [{name:"Ribbon Pakoda",price:"₹320/kg"},{name:"Thattai",price:"₹360/kg"},{name:"Kara Sev",price:"₹300/kg"},{name:"Butter Murukku",price:"₹380/kg"}],
    image: vendor04Listing,
    gallery: [vendor04DetailHero, vendor04DetailSpeciality, vendor04DetailMenu],
    map: "NSR Road, Saibaba Colony, Coimbatore, Tamil Nadu"
  },
  {
    id: "sugar-and-spice",
    name: "Sugar & Spice Studio",
    tagline: "Beautiful dessert tables and sweet treats",
    category: "Dessert Studio",
    rating: "4.8",
    reviews: 97,
    price: "₹550",
    priceNote: "per kg onwards",
    location: "Peelamedu, Coimbatore",
    address: "Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu 641004",
    phone: "+91 8072223658",
    hours: "10:00 AM – 9:00 PM",
    years: "8+ years",
    description: "A contemporary dessert studio for themed sweet tables, bite-sized treats, custom packaging and coordinated event dessert displays.",
    specialties: ["Brownie Bites", "Mini Tarts", "Dessert Cups", "Gift Boxes"],
    menu: [{name:"Brownie Bites",price:"₹650/kg"},{name:"Mini Tarts",price:"₹720/kg"},{name:"Dessert Cups",price:"₹95/piece"},{name:"Gift Boxes",price:"From ₹499"}],
    image: vendor05Listing,
    gallery: [vendor05DetailHero, vendor05DetailSpeciality, vendor05DetailMenu],
    map: "Avinashi Road, Peelamedu, Coimbatore, Tamil Nadu"
  },
  {
    id: "amma-kadai",
    name: "Amma Kadai Snacks",
    tagline: "Homestyle snacks for happy gatherings",
    category: "Snacks & Savouries",
    rating: "4.5",
    reviews: 88,
    price: "₹250",
    priceNote: "per kg onwards",
    location: "Singanallur, Coimbatore",
    address: "Trichy Road, Singanallur, Coimbatore, Tamil Nadu 641005",
    phone: "+91 8072223668",
    hours: "8:00 AM – 9:00 PM",
    years: "10+ years",
    description: "Homestyle savouries prepared in small batches, with practical bulk packs for birthdays, housewarmings and traditional functions.",
    specialties: ["Ribbon Pakoda", "Seedai", "Masala Peanuts", "Mixture"],
    menu: [{name:"Ribbon Pakoda",price:"₹290/kg"},{name:"Seedai",price:"₹420/kg"},{name:"Masala Peanuts",price:"₹280/kg"},{name:"Mixture",price:"₹260/kg"}],
    image: vendor06Listing,
    gallery: [vendor06DetailHero, vendor06DetailSpeciality, vendor06DetailMenu],
    map: "Trichy Road, Singanallur, Coimbatore, Tamil Nadu"
  },
  {
    id: "royal-treats",
    name: "Royal Treats Confectioners",
    tagline: "Signature sweets for grand celebrations",
    category: "Premium Sweets",
    rating: "4.7",
    reviews: 143,
    price: "₹500",
    priceNote: "per kg onwards",
    location: "Town Hall, Coimbatore",
    address: "Oppanakara Street, Town Hall, Coimbatore, Tamil Nadu 641001",
    phone: "+91 8072223678",
    hours: "9:30 AM – 10:00 PM",
    years: "20+ years",
    description: "A central-city confectioner with a broad selection of traditional sweets, savouries and custom return-gift packs for events of every size.",
    specialties: ["Mysore Pak", "Gulab Jamun", "Laddu", "Assorted Packs"],
    menu: [{name:"Mysore Pak",price:"₹620/kg"},{name:"Gulab Jamun",price:"₹440/kg"},{name:"Laddu",price:"₹490/kg"},{name:"Assorted Packs",price:"From ₹350"}],
    image: vendor07Listing,
    gallery: [vendor07DetailHero, vendor07DetailSpeciality, vendor07DetailMenu],
    map: "Oppanakara Street, Town Hall, Coimbatore, Tamil Nadu"
  },
  {
    id: "village-mithai",
    name: "Village Mithai House",
    tagline: "Rooted in tradition, made for today",
    category: "Traditional Sweets",
    rating: "4.6",
    reviews: 76,
    price: "₹350",
    priceNote: "per kg onwards",
    location: "Vadavalli, Coimbatore",
    address: "Maruthamalai Main Road, Vadavalli, Coimbatore, Tamil Nadu 641041",
    phone: "+91 8072223688",
    hours: "8:30 AM – 9:30 PM",
    years: "14+ years",
    description: "Traditional regional sweets and festive snacks made for family events, poojas and community celebrations.",
    specialties: ["Adhirasam", "Ellu Urundai", "Palkova", "Kai Murukku"],
    menu: [{name:"Adhirasam",price:"₹480/kg"},{name:"Ellu Urundai",price:"₹390/kg"},{name:"Palkova",price:"₹560/kg"},{name:"Kai Murukku",price:"₹420/kg"}],
    image: vendor08Listing,
    gallery: [vendor08DetailHero, vendor08DetailSpeciality, vendor08DetailMenu],
    map: "Maruthamalai Main Road, Vadavalli, Coimbatore, Tamil Nadu"
  },
  {
    id: "urban-mithai",
    name: "Urban Mithai Co.",
    tagline: "Fresh flavours, beautifully presented",
    category: "Luxury Mithai",
    rating: "4.8",
    reviews: 112,
    price: "₹600",
    priceNote: "per kg onwards",
    location: "Saravanampatti, Coimbatore",
    address: "Sathy Road, Saravanampatti, Coimbatore, Tamil Nadu 641035",
    phone: "+91 8072223698",
    hours: "10:00 AM – 10:00 PM",
    years: "6+ years",
    description: "A modern mithai counter specialising in neat presentation, curated assortments and individually packed sweets for corporate and social events.",
    specialties: ["Rose Sandesh", "Kaju Roll", "Mini Mithai", "Event Hampers"],
    menu: [{name:"Rose Sandesh",price:"₹780/kg"},{name:"Kaju Roll",price:"₹1,050/kg"},{name:"Mini Mithai",price:"₹850/kg"},{name:"Event Hampers",price:"From ₹650"}],
    image: vendor09Listing,
    gallery: [vendor09DetailHero, vendor09DetailSpeciality, vendor09DetailMenu],
    map: "Sathy Road, Saravanampatti, Coimbatore, Tamil Nadu"
  },
  {
    id: "pollachi-palaharam",
    name: "Pollachi Palaharam",
    tagline: "Local taste for memorable occasions",
    category: "Traditional Sweets",
    rating: "4.7",
    reviews: 104,
    price: "₹300",
    priceNote: "per kg onwards",
    location: "Pollachi, Coimbatore District",
    address: "New Scheme Road, Pollachi, Tamil Nadu 642001",
    phone: "+91 8072223648",
    hours: "8:00 AM – 9:00 PM",
    years: "16+ years",
    description: "A regional favourite concept offering traditional sweets, crunchy savouries and bulk celebration packs inspired by Kongu flavours.",
    specialties: ["Paal Kozhukattai", "Adhirasam", "Mixture", "Then Mittai"],
    menu: [{name:"Paal Kozhukattai",price:"₹180/box"},{name:"Adhirasam",price:"₹460/kg"},{name:"Mixture",price:"₹270/kg"},{name:"Then Mittai",price:"₹320/kg"}],
    image: vendor10Listing,
    gallery: [vendor10DetailHero, vendor10DetailSpeciality, vendor10DetailMenu],
    map: "New Scheme Road, Pollachi, Tamil Nadu"
  }
];

export default vendors;

