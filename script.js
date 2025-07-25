// Global variables
let currentUser = null;
let users = [];
let trips = [];
let expenses = [];
let currentTripId = null;
let budgetChart = null;
let cashFlowChart = null; // New chart variable
let currentSection = 'home';

// --- NEW: Run this when the DOM is fully loaded ---
document.addEventListener('DOMContentLoaded', () => {
    // Night mode functionality
    const nightModeToggle = document.getElementById('night-mode-toggle');
    const body = document.body;

    // Function to set the theme
    const setNightMode = (isNight) => {
        if (isNight) {
            body.classList.add('night-mode');
        } else {
            body.classList.remove('night-mode');
        }
    };

    // Toggle button event
    nightModeToggle.addEventListener('click', () => {
        const isNight = body.classList.toggle('night-mode');
        localStorage.setItem('nightMode', isNight);
    });

    // Check localStorage for saved preference
    const savedNightMode = localStorage.getItem('nightMode') === 'true';
    setNightMode(savedNightMode);


    // If no user is logged in, show the auth section and hide the main content
    if (!currentUser) {
        document.getElementById('authSection').style.display = 'block';
        document.getElementById('home').style.display = 'none';
        document.getElementById('dashboard').style.display = 'none';
        document.getElementById('about').style.display = 'none';
    }
});

// --- NEW: Detailed Destination Data ---
const destinationsData = {
    "Kuala Lumpur": {
        attractions: [
            { name: "Petronas Twin Towers", avgExpense: 80, operatingHours: "10:00 - 18:00", operatingDays: "Tuesday - Sunday", rating: 4.7 },
            { name: "Batu Caves", avgExpense: 5, operatingHours: "07:00 - 20:00", operatingDays: "Daily", rating: 3.0 },
            { name: "Menara KL Tower", avgExpense: 52, operatingHours: "09:00 - 22:00", operatingDays: "Daily", rating: 4.4 },
        ],
        cuisine: [
            { name: "Jalan Alor Food Street", avgExpense: 30, operatingHours: "17:00 - Late", operatingDays: "Daily", rating: 4.6 },
            { name: "Nasi Lemak Antarabangsa", avgExpense: 15, operatingHours: "18:00 - 05:00", operatingDays: "Daily", rating: 4.3 },
        ],
        activities: [
            { name: "Aquaria KLCC", avgExpense: 75, operatingHours: "10:00 - 20:00", operatingDays: "Daily", rating: 4.5 },
            { name: "KL Bird Park", avgExpense: 63, operatingHours: "09:00 - 18:00", operatingDays: "Daily", rating: 4.4 },
        ],
        shopping: [
            { name: "Suria KLCC", avgExpense: 200, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.6 },
            { name: "Central Market", avgExpense: 50, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.3 },
        ],
        accommodation: [
            { name: "Budget Hostels (Chinatown)", avgExpense: 60, operatingHours: "24/7", operatingDays: "Daily", rating: 2.0 },
            { name: "Mid-range Hotels (Bukit Bintang)", avgExpense: 250, operatingHours: "24/7", operatingDays: "Daily", rating: 4.5 },
        ]
    },
    "Penang": {
        attractions: [
            { name: "Penang Hill", avgExpense: 30, operatingHours: "06:30 - 22:00", operatingDays: "Daily", rating: 4.6 },
            { name: "Kek Lok Si Temple", avgExpense: 0, operatingHours: "08:30 - 17:30", operatingDays: "Daily", rating: 2.7 },
        ],
        cuisine: [
            { name: "Gurney Drive Hawker Centre", avgExpense: 25, operatingHours: "16:30 - 23:00", operatingDays: "Daily", rating: 4.2 },
            { name: "Penang Road Famous Teochew Chendul", avgExpense: 5, operatingHours: "10:30 - 19:00", operatingDays: "Daily", rating: 3.5 },
        ],
        activities: [
            { name: "ESCAPE Theme Park", avgExpense: 147, operatingHours: "10:00 - 18:00", operatingDays: "Tuesday - Sunday", rating: 3.6 },
            { name: "Explore George Town Street Art", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 4.8 },
        ],
        shopping: [
            { name: "Gurney Plaza", avgExpense: 150, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 2.4 },
        ],
         accommodation: [
            { name: "Heritage Hotels (George Town)", avgExpense: 300, operatingHours: "24/7", operatingDays: "Daily", rating: 4.6 },
            { name: "Beach Resorts (Batu Ferringhi)", avgExpense: 400, operatingHours: "24/7", operatingDays: "Daily", rating: 3.3 },
        ]
    },
    "Langkawi": {
        attractions: [
            { name: "Langkawi Sky Bridge & Cable Car", avgExpense: 85, operatingHours: "09:30 - 19:00", operatingDays: "Daily", rating: 4.7 },
            { name: "Tanjung Rhu Beach", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 4.6 },
        ],
        cuisine: [
            { name: "Wonderland Food Store (Seafood)", avgExpense: 60, operatingHours: "18:00 - 23:00", operatingDays: "Daily", rating: 4.3 },
            { name: "Nasi Dagang Pak Malau", avgExpense: 15, operatingHours: "08:00 - 14:00", operatingDays: "Daily", rating: 3.5 },
        ],
        activities: [
            { name: "Island Hopping (Tasik Dayang Bunting)", avgExpense: 45, operatingHours: "09:00 - 16:00", operatingDays: "Daily", rating: 4.5 },
            { name: "Mangrove Forest & Cave Tour", avgExpense: 120, operatingHours: "09:00 - 17:00", operatingDays: "Daily", rating: 2.8 },
        ],
        shopping: [
            { name: "The Zon Duty Free", avgExpense: 100, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 2.1 },
        ],
        accommodation: [
            { name: "Beach Chalets (Pantai Cenang)", avgExpense: 150, operatingHours: "24/7", operatingDays: "Daily", rating: 3.2 },
            { name: "Luxury Resorts (Datai Bay)", avgExpense: 1500, operatingHours: "24/7", operatingDays: "Daily", rating: 4.8 },
        ]
    },
    "Malacca": {
        attractions: [
            { name: "Jonker Street Night Market", avgExpense: 0, operatingHours: "18:00 - 00:00", operatingDays: "Friday - Sunday", rating: 4.4 },
            { name: "A Famosa Fort", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 4.3 },
        ],
        cuisine: [
            { name: "Capitol Satay Celup", avgExpense: 40, operatingHours: "16:00 - 01:00", operatingDays: "Daily", rating: 4.2 },
            { name: "Jonker 88 (Cendol & Laksa)", avgExpense: 20, operatingHours: "09:30 - 18:00", operatingDays: "Daily", rating: 4.4 },
        ],
        activities: [
            { name: "Melaka River Cruise", avgExpense: 30, operatingHours: "09:00 - 23:30", operatingDays: "Daily", rating: 4.4 },
            { name: "Trishaw Ride", avgExpense: 40, operatingHours: "Varies", operatingDays: "Daily", rating: 4.1 },
        ],
        shopping: [
            { name: "Dataran Pahlawan Melaka Megamall", avgExpense: 120, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.3 },
        ],
        accommodation: [
            { name: "Guesthouses (Jonker Street)", avgExpense: 100, operatingHours: "24/7", operatingDays: "Daily", rating: 4.3 },
            { name: "Riverside Hotels", avgExpense: 250, operatingHours: "24/7", operatingDays: "Daily", rating: 4.5 },
        ]
    },
    "Kota Kinabalu": {
        attractions: [
            { name: "Mount Kinabalu National Park", avgExpense: 15, operatingHours: "07:00 - 17:00", operatingDays: "Daily", rating: 4.7 },
            { name: "Kota Kinabalu City Mosque", avgExpense: 5, operatingHours: "08:00 - 17:00", operatingDays: "Daily (check prayer times)", rating: 4.6 },
        ],
        cuisine: [
            { name: "Welcome Seafood Restaurant", avgExpense: 70, operatingHours: "12:00 - 00:00", operatingDays: "Daily", rating: 4.4 },
            { name: "Yee Fung Laksa", avgExpense: 15, operatingHours: "06:30 - 17:00", operatingDays: "Daily", rating: 4.5 },
        ],
        activities: [
            { name: "Island Hopping (Tunku Abdul Rahman Park)", avgExpense: 60, operatingHours: "08:30 - 17:00", operatingDays: "Daily", rating: 4.6 },
            { name: "Klias River Cruise (Proboscis Monkeys)", avgExpense: 180, operatingHours: "13:00 - 20:00", operatingDays: "Daily", rating: 4.5 },
        ],
        shopping: [
            { name: "Imago Shopping Mall", avgExpense: 150, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.5 },
            { name: "Filipino Market (Handicrafts)", avgExpense: 40, operatingHours: "09:00 - 22:00", operatingDays: "Daily", rating: 4.2 },
        ],
        accommodation: [
            { name: "City Centre Hotels", avgExpense: 200, operatingHours: "24/7", operatingDays: "Daily", rating: 4.4 },
            { name: "Seaside Resorts", avgExpense: 450, operatingHours: "24/7", operatingDays: "Daily", rating: 4.6 },
        ]
    },
     "Kuching": {
        attractions: [
            { name: "Semenggoh Wildlife Centre", avgExpense: 10, operatingHours: "08:00-10:00, 14:00-16:00", operatingDays: "Daily", rating: 4.6 },
            { name: "Sarawak Cultural Village", avgExpense: 60, operatingHours: "09:00 - 17:00", operatingDays: "Daily", rating: 4.5 },
        ],
        cuisine: [
            { name: "Chong Choon Cafe (Sarawak Laksa)", avgExpense: 15, operatingHours: "06:30 - 12:30", operatingDays: "Wednesday - Monday", rating: 4.5 },
            { name: "Top Spot Food Court (Seafood)", avgExpense: 50, operatingHours: "17:00 - 00:00", operatingDays: "Daily", rating: 4.4 },
        ],
        activities: [
            { name: "Bako National Park Day Trip", avgExpense: 40, operatingHours: "08:00 - 17:00", operatingDays: "Daily", rating: 4.7 },
            { name: "Kuching Waterfront Stroll", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 4.5 },
        ],
        shopping: [
            { name: "Main Bazaar (Antiques & Crafts)", avgExpense: 50, operatingHours: "09:00 - 18:00", operatingDays: "Daily", rating: 4.3 },
        ],
        accommodation: [
            { name: "Waterfront Hotels", avgExpense: 220, operatingHours: "24/7", operatingDays: "Daily", rating: 4.4 },
            { name: "Boutique Guesthouses", avgExpense: 120, operatingHours: "24/7", operatingDays: "Daily", rating: 4.6 },
        ]
    },
    "Johor Bahru": {
        attractions: [
            { name: "Legoland Malaysia", avgExpense: 189, operatingHours: "10:00 - 18:00", operatingDays: "Daily", rating: 4.4 },
            { name: "Arulmigu Sri Rajakaliamman Glass Temple", avgExpense: 10, operatingHours: "07:00 - 22:00", operatingDays: "Daily", rating: 4.3 },
        ],
        cuisine: [
            { name: "Restoran Ya Wang (Duck)", avgExpense: 45, operatingHours: "08:00 - 18:00", operatingDays: "Daily", rating: 4.4 },
            { name: "Hiap Joo Bakery & Biscuit Factory", avgExpense: 12, operatingHours: "07:30 - 17:00", operatingDays: "Monday - Saturday", rating: 4.6 },
        ],
        activities: [
            { name: "Angry Birds Activity Park", avgExpense: 75, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.0 },
        ],
        shopping: [
            { name: "Johor Bahru City Square", avgExpense: 130, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.4 },
            { name: "Johor Premium Outlets", avgExpense: 300, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.4 },
        ],
        accommodation: [
            { name: "City Centre Hotels", avgExpense: 180, operatingHours: "24/7", operatingDays: "Daily", rating: 4.2 },
            { name: "Apartments near Legoland", avgExpense: 250, operatingHours: "24/7", operatingDays: "Daily", rating: 4.5 },
        ]
    },
    "Cameron Highlands": {
        attractions: [
            { name: "BOH Tea Plantation Sungai Palas", avgExpense: 0, operatingHours: "08:30 - 16:30", operatingDays: "Tuesday - Sunday", rating: 4.6 },
            { name: "Mossy Forest", avgExpense: 30, operatingHours: "08:00 - 16:00", operatingDays: "Daily", rating: 4.5 },
        ],
        cuisine: [
            { name: "Steamboat Dinner", avgExpense: 40, operatingHours: "17:00 - 23:00", operatingDays: "Daily", rating: 4.3 },
            { name: "Scones & Tea at The Lord's Cafe", avgExpense: 20, operatingHours: "10:00 - 18:00", operatingDays: "Monday - Saturday", rating: 4.5 },
        ],
        activities: [
            { name: "Strawberry Picking (Big Red Strawberry Farm)", avgExpense: 15, operatingHours: "08:30 - 18:00", operatingDays: "Daily", rating: 4.2 },
            { name: "Hiking Trail No. 10", avgExpense: 0, operatingHours: "Daylight Hours", operatingDays: "Daily", rating: 4.4 },
        ],
        shopping: [
            { name: "Kea Farm Market", avgExpense: 25, operatingHours: "08:00 - 18:00", operatingDays: "Daily", rating: 4.1 },
        ],
        accommodation: [
            { name: "Tudor-style Hotels", avgExpense: 250, operatingHours: "24/7", operatingDays: "Daily", rating: 4.3 },
            { name: "Guesthouses in Tanah Rata", avgExpense: 100, operatingHours: "24/7", operatingDays: "Daily", rating: 4.1 },
        ]
    },
    "Genting Highlands": {
        attractions: [
            { name: "Genting SkyWorlds Theme Park", avgExpense: 151, operatingHours: "11:00 - 18:00", operatingDays: "Daily", rating: 4.2 },
            { name: "Chin Swee Caves Temple", avgExpense: 0, operatingHours: "09:00 - 18:00", operatingDays: "Daily", rating: 4.6 },
        ],
        cuisine: [
            { name: "Burger & Lobster", avgExpense: 150, operatingHours: "12:00 - 22:00", operatingDays: "Daily", rating: 4.4 },
            { name: "Malaysian Food Street", avgExpense: 35, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.1 },
        ],
        activities: [
            { name: "Awana SkyWay Cable Car", avgExpense: 18, operatingHours: "07:00 - 00:00", operatingDays: "Daily", rating: 4.7 },
            { name: "Skytropolis Indoor Theme Park", avgExpense: 62, operatingHours: "14:00 - 21:00", operatingDays: "Daily", rating: 4.3 },
        ],
        shopping: [
            { name: "Genting Highlands Premium Outlets", avgExpense: 250, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.4 },
            { name: "SkyAvenue Mall", avgExpense: 200, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.5 },
        ],
        accommodation: [
            { name: "First World Hotel", avgExpense: 200, operatingHours: "24/7", operatingDays: "Daily", rating: 3.8 },
            { name: "Crockfords Hotel", avgExpense: 1200, operatingHours: "24/7", operatingDays: "Daily", rating: 4.7 },
        ]
    },
    "Ipoh": {
        attractions: [
            { name: "Concubine Lane", avgExpense: 0, operatingHours: "09:00 - 18:00", operatingDays: "Daily", rating: 4.3 },
            { name: "Kek Lok Tong Cave Temple", avgExpense: 0, operatingHours: "07:00 - 17:30", operatingDays: "Daily", rating: 4.6 },
        ],
        cuisine: [
            { name: "Restoran Tauge Ayam Lou Wong", avgExpense: 25, operatingHours: "10:30 - 21:00", operatingDays: "Daily", rating: 4.2 },
            { name: "Nam Heong White Coffee", avgExpense: 15, operatingHours: "07:00 - 17:30", operatingDays: "Daily", rating: 3.1 },
        ],
        activities: [
            { name: "Lost World of Tambun", avgExpense: 117, operatingHours: "11:00 - 18:00", operatingDays: "Monday - Sunday (Closed Tuesdays)", rating: 4.3 },
            { name: "Ipoh Mural Art Trail", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 2.4 },
        ],
        shopping: [
            { name: "Ipoh Parade", avgExpense: 100, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 1.2 },
        ],
        accommodation: [
            { name: "Boutique Hotels (Old Town)", avgExpense: 180, operatingHours: "24/7", operatingDays: "Daily", rating: 4.5 },
            { name: "Modern City Hotels", avgExpense: 220, operatingHours: "24/7", operatingDays: "Daily", rating: 3.3 },
        ]
    },
    "Tioman Island": {
        attractions: [
            { name: "Juara Turtle Project", avgExpense: 10, operatingHours: "10:00 - 16:00", operatingDays: "Daily (Seasonal)", rating: 4.7 },
        ],
        cuisine: [
            { name: "Riverside Cafe", avgExpense: 40, operatingHours: "08:00 - 22:00", operatingDays: "Daily (Seasonal)", rating: 4.4 },
        ],
        activities: [
            { name: "Snorkeling at Renggis Island", avgExpense: 80, operatingHours: "Daylight Hours", operatingDays: "Daily (Mar - Oct)", rating: 2.8 },
            { name: "Scuba Diving", avgExpense: 250, operatingHours: "08:00 - 17:00", operatingDays: "Daily (Mar - Oct)", rating: 4.7 },
            { name: "Jungle Trekking to Asah Waterfall", avgExpense: 0, operatingHours: "Daylight Hours", operatingDays: "Daily (Mar - Oct)", rating: 4.5 },
        ],
        shopping: [
            { name: "Vision Commerce (Duty-Free)", avgExpense: 70, operatingHours: "10:00 - 21:00", operatingDays: "Daily (Seasonal)", rating: 3.9 },
        ],
        accommodation: [
            { name: "Beachfront Chalets", avgExpense: 200, operatingHours: "24/7", operatingDays: "Daily (Mar - Oct)", rating: 4.1 },
            { name: "Dive Resorts", avgExpense: 400, operatingHours: "24/7", operatingDays: "Daily (Mar - Oct)", rating: 4.6 },
        ]
    },
    "Perhentian Islands": {
        attractions: [
            { name: "Turtle Beach", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily (Mar - Oct)", rating: 4.8 },
            { name: "Shark Point", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily (Mar - Oct)", rating: 4.6 },
        ],
        cuisine: [
            { name: "BBQ Dinner on Long Beach", avgExpense: 50, operatingHours: "18:00 - 22:00", operatingDays: "Daily (Mar - Oct)", rating: 4.4 },
        ],
        activities: [
            { name: "Snorkeling Trip (3 Points)", avgExpense: 40, operatingHours: "09:00 - 16:00", operatingDays: "Daily (Mar - Oct)", rating: 4.7 },
            { name: "Kayaking", avgExpense: 30, operatingHours: "Daylight Hours", operatingDays: "Daily (Mar - Oct)", rating: 4.5 },
            { name: "Discover Scuba Diving (DSD)", avgExpense: 220, operatingHours: "09:00 - 17:00", operatingDays: "Daily (Mar - Oct)", rating: 4.8 },
        ],
        shopping: [
            { name: "Local village shops", avgExpense: 20, operatingHours: "Varies", operatingDays: "Daily (Mar - Oct)", rating: 3.5 },
        ],
        accommodation: [
            { name: "Basic Chalets (Long Beach)", avgExpense: 100, operatingHours: "24/7", operatingDays: "Daily (Mar - Oct)", rating: 3.9 },
            { name: "Seaview Resorts (Perhentian Besar)", avgExpense: 350, operatingHours: "24/7", operatingDays: "Daily (Mar - Oct)", rating: 4.3 },
        ]
    },
     "Redang Island": {
        attractions: [
            { name: "Pasir Panjang (Long Beach)", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily (Mar - Oct)", rating: 4.7 },
        ],
        cuisine: [
            { name: "Resort Buffet Dinner", avgExpense: 80, operatingHours: "19:00 - 21:00", operatingDays: "Daily (Mar - Oct)", rating: 3.0 },
        ],
        activities: [
            { name: "Open Water Dive Course", avgExpense: 1200, operatingHours: "09:00 - 17:00", operatingDays: "Daily (Mar - Oct)", rating: 4.8 },
            { name: "Snorkeling at Marine Park Centre", avgExpense: 5, operatingHours: "09:00 - 17:00", operatingDays: "Daily (Mar - Oct)", rating: 4.6 },
            { name: "Sunset Watching", avgExpense: 0, operatingHours: "18:00 - 19:30", operatingDays: "Daily (Mar - Oct)", rating: 4.8 },
        ],
        shopping: [
             { name: "Resort Souvenir Shops", avgExpense: 50, operatingHours: "09:00 - 20:00", operatingDays: "Daily (Mar - Oct)", rating: 3.8 },
        ],
        accommodation: [
            { name: "All-Inclusive Resorts", avgExpense: 600, operatingHours: "24/7", operatingDays: "Daily (Mar - Oct)", rating: 4.5 },
        ]
    },
    "Sabah": {
        attractions: [
            { name: "Signal Hill Observatory Platform", avgExpense: 5, operatingHours: "06:00 - 22:00", operatingDays: "Daily", rating: 4.2 },
            { name: "Atkinson Clock Tower", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 2.0 }
        ],
        cuisine: [
            { name: "Welcome Seafood Restaurant", avgExpense: 70, operatingHours: "12:00 - 00:00", operatingDays: "Daily", rating: 4.4 },
            { name: "Fook Yuen Cafe & Bakery (Gaya St)", avgExpense: 15, operatingHours: "06:30 - 01:00", operatingDays: "Daily", rating: 4.3 }
        ],
        activities: [
            { name: "Island Hopping from Jesselton Point", avgExpense: 60, operatingHours: "08:00 - 17:00", operatingDays: "Daily", rating: 4.6 },
            { name: "Stroll along KK Waterfront", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 2.4 }
        ],
        shopping: [
            { name: "Gaya Street Sunday Market", avgExpense: 50, operatingHours: "06:00 - 13:00", operatingDays: "Sunday", rating: 4.5 },
            { name: "Imago Shopping Mall", avgExpense: 150, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.5 }
        ],
        accommodation: [
            { name: "Downtown Hotels (Gaya Street area)", avgExpense: 200, operatingHours: "24/7", operatingDays: "Daily", rating: 4.3 },
            { name: "Backpacker Hostels", avgExpense: 70, operatingHours: "24/7", operatingDays: "Daily", rating: 3.1 }
        ]
    },
    "Sarawak": {
        attractions: [
            { name: "Kuching Waterfront", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 4.5 },
            { name: "Darul Hana Bridge", avgExpense: 0, operatingHours: "24/7", operatingDays: "Daily", rating: 4.6 }
        ],
        cuisine: [
            { name: "Top Spot Food Court (Seafood)", avgExpense: 50, operatingHours: "17:00 - 00:00", operatingDays: "Daily", rating: 4.4 },
            { name: "James Brooke Bistro & Cafe", avgExpense: 60, operatingHours: "10:00 - 00:00", operatingDays: "Daily", rating: 2.3 }
        ],
        activities: [
            { name: "Sampan Ride across Sarawak River", avgExpense: 1, operatingHours: "07:00 - 22:00", operatingDays: "Daily", rating: 4.7 },
            { name: "Explore Main Bazaar & Carpenter St", avgExpense: 0, operatingHours: "Daylight Hours", operatingDays: "Daily", rating: 3.4 }
        ],
        shopping: [
            { name: "Main Bazaar (Souvenirs & Antiques)", avgExpense: 50, operatingHours: "09:00 - 18:00", operatingDays: "Daily", rating: 4.3 },
            { name: "Plaza Merdeka", avgExpense: 120, operatingHours: "10:00 - 22:00", operatingDays: "Daily", rating: 4.2 }
        ],
        accommodation: [
            { name: "Hotels along Kuching Waterfront", avgExpense: 250, operatingHours: "24/7", operatingDays: "Daily", rating: 4.5 },
            { name: "Guesthouses near Main Bazaar", avgExpense: 120, operatingHours: "24/7", operatingDays: "Daily", rating: 3.4 }
        ]
    }
};
// --- MODIFIED: Navigation Function ---
function navigateToSection(section, elementId) {
    const sections = ['home', 'dashboard', 'about'];
    sections.forEach(s => {
        const element = document.getElementById(s);
        if (element) {
            element.style.display = 'none';
        }
    });

    const targetSection = document.getElementById(section);
    if (targetSection) {
        targetSection.style.display = 'block';
    }

    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`.nav-link[href="#${section}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
    
    // If an elementId is provided, scroll to it
    if(elementId) {
        const targetElement = document.getElementById(elementId);
        if(targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    currentSection = section;
    closeMobileMenu();
}

// Navbar dropdown functions (no major changes)
function toggleDropdown(event) {
    event.preventDefault();
    if (window.innerWidth <= 860) {
        const dropdown = event.currentTarget.parentElement;
        const content = dropdown.querySelector('.dropdown-content');
        content.style.position = 'static';
        content.style.opacity = content.style.opacity === '1' ? '0' : '1';
        content.style.visibility = content.style.visibility === 'visible' ? 'hidden' : 'visible';
    }
}

function toggleUserDropdown(event) {
    event.preventDefault();
    if (window.innerWidth <= 860) {
        const dropdown = event.currentTarget.parentElement;
        const content = dropdown.querySelector('.user-dropdown-content');
        content.style.position = 'static';
        content.style.opacity = content.style.opacity === '1' ? '0' : '1';
        content.style.visibility = content.style.visibility === 'visible' ? 'hidden' : 'visible';
    }
}

function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    const navRight = document.getElementById('navRight');
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    navRight.classList.toggle('active');
}

function closeMobileMenu() {
    document.getElementById('navMenu').classList.remove('active');
    document.getElementById('navRight').classList.remove('active');
    document.getElementById('navToggle').classList.remove('active');
}

function showProfile() { alert('Profile functionality coming soon!'); closeMobileMenu(); }
function showSettings() { alert('Settings functionality coming soon!'); closeMobileMenu(); }

function updateNavbar() {
    const navUser = document.getElementById('navUser');
    if (currentUser) {
        navUser.style.display = 'block';
        document.getElementById('navUsername').textContent = currentUser.name;
    } else {
        navUser.style.display = 'none';
    }
}

// Authentication functions
        function switchAuthTab(tab) {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            document.querySelector(`[onclick="switchAuthTab('${tab}')"]`).classList.add('active');
            
            if (tab === 'login') {
                document.getElementById('loginForm').classList.remove('hidden');
                document.getElementById('registerForm').classList.add('hidden');
            } else {
                document.getElementById('loginForm').classList.add('hidden');
                document.getElementById('registerForm').classList.remove('hidden');
            }
        }

        function register() {
            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const currency = document.getElementById('registerCurrency').value;

            if (!name || !email || !password) {
                alert('Please fill all fields');
                return;
            }

            if (users.find(u => u.email === email)) {
                alert('Email already registered');
                return;
            }

            const newUser = {
                id: Date.now(),
                name: name,
                email: email,
                password: password,
                currency: currency
            };

            users.push(newUser);
            alert('Registration successful! Please login.');
            switchAuthTab('login');
        }

        // --- MODIFIED: Login function ---
        function login() {
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            if (!email || !password) {
                alert('Please enter email and password');
                return;
            }

            const user = users.find(u => u.email === email && u.password === password);
            if (!user) {
                alert('Invalid credentials');
                return;
            }

            currentUser = user;
            
            // Hide auth section and show user info
            document.getElementById('authSection').style.display = 'none';
            document.getElementById('userInfo').classList.remove('hidden');
            document.getElementById('currentUser').textContent = user.name;
            
            // Update navbar
            updateNavbar();
            
            // Navigate to the home page with the carousel
            navigateToSection('home');
            document.getElementById('bestServices').style.display = 'block'; // Show services
            
            loadUserData();
        }

        // --- MODIFIED: Logout function ---
        function logout() {
            // Reset user and trip info
            currentUser = null;
            currentTripId = null;

            // Hide all main content sections
            document.getElementById('home').style.display = 'none';
            document.getElementById('dashboard').style.display = 'none';
            document.getElementById('about').style.display = 'none';
            document.getElementById('userInfo').classList.add('hidden');
            document.getElementById('bestServices').style.display = 'none'; // Hide services
            
            // Show the authentication section
            document.getElementById('authSection').style.display = 'block';
            
            // Clear user info display
            document.getElementById('currentUser').textContent = '';

            // Update navbar to logged-out state
            updateNavbar();

            // Reset dashboard elements
            document.getElementById('tripsList').innerHTML = '<p>No trips yet. Create one to get started!</p>';
            document.getElementById('currentTripInfo').innerHTML = '<p>Select a trip to view expenses</p>';
            document.getElementById('budgetOverview').innerHTML = '<p>Select a trip to view budget</p>';
            if(budgetChart) budgetChart.destroy();
            if(cashFlowChart) cashFlowChart.destroy();
            document.getElementById('groupOverview').innerHTML = '';
            const tipsContainer = document.getElementById('tipsContainer');
            if (tipsContainer) {
                tipsContainer.innerHTML = '';
            }
            
            // Hide buttons that need a trip selection
            ['addExpenseBtn', 'manageGroupBtn', 'exportPdfBtn', 'exportCsvBtn'].forEach(id => {
                const btn = document.getElementById(id);
                if(btn) btn.style.display = 'none';
            });

            // Clear login form fields
            document.getElementById('loginEmail').value = '';
            document.getElementById('loginPassword').value = '';
            
            // Close any open modals
            closeModal('tripModal');
            closeModal('expenseModal');
            closeModal('participantsModal');
            
            // Close mobile menu if open
            closeMobileMenu();
        }

        // Update navbar when user logs in/out
        function updateNavbar() {
            const navUser = document.getElementById('navUser');
            const navUsername = document.getElementById('navUsername');
            
            if (currentUser) {
                navUser.style.display = 'block';
                navUsername.textContent = currentUser.name;
            } else {
                navUser.style.display = 'none';
            }
        }

// Trip management
function createTrip() {
    const name = document.getElementById('tripName').value;
    const destination = document.getElementById('tripDestination').value;
    const startDate = document.getElementById('tripStartDate').value;
    const endDate = document.getElementById('tripEndDate').value;
    const budget = parseFloat(document.getElementById('tripBudget').value);
    if (!name || !destination || !startDate || !endDate || !budget) { alert('Please fill all fields'); return; }
    const newTrip = { id: Date.now(), userId: currentUser.id, name, destination, startDate, endDate, budget, participants: [currentUser.name] };
    trips.push(newTrip);
    closeModal('tripModal');
    loadUserData();
    // Clear form
    ['tripName', 'tripStartDate', 'tripEndDate', 'tripBudget'].forEach(id => document.getElementById(id).value = '');
}

function selectTrip(tripId) {
    currentTripId = tripId;
    const trip = trips.find(t => t.id === tripId);
    document.querySelectorAll('.trip-item').forEach(item => item.classList.remove('active'));
    document.querySelector(`[onclick="selectTrip(${tripId})"]`).classList.add('active');
    
    document.getElementById('currentTripInfo').innerHTML = `<h4>${trip.name}</h4><p>📍 ${trip.destination}</p><p>📅 ${trip.startDate} to ${trip.endDate}</p>`;
    ['addExpenseBtn', 'manageGroupBtn', 'exportPdfBtn', 'exportCsvBtn'].forEach(id => document.getElementById(id).style.display = 'inline-block');
    
    // Load all data for the selected trip
    loadExpenses();
    updateBudgetOverview();
    updateGroupOverview();
    renderTips(trip.destination);
    updateCashFlowChart(); // New function call
}

// Expense management
function addExpense() {
    const description = document.getElementById('expenseDescription').value;
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    const date = document.getElementById('expenseDate').value || new Date().toISOString().split('T')[0];
    const category = document.getElementById('expenseCategory').value;
    const paidBy = document.getElementById('expensePaidBy').value;
    if (!description || !amount || !paidBy) { alert('Please fill required fields'); return; }
    
    const sharedWith = Array.from(document.querySelectorAll('#expenseSharedWith input:checked')).map(cb => cb.value);
    const newExpense = { id: Date.now(), tripId: currentTripId, description, amount, category, paidBy, sharedWith: sharedWith.length > 0 ? sharedWith : [paidBy], date, notes: document.getElementById('expenseNotes').value };
    
    expenses.push(newExpense);
    // Sort expenses by date after adding a new one
    expenses.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    closeModal('expenseModal');
    loadExpenses();
    updateBudgetOverview();
    updateGroupOverview();
    updateCashFlowChart(); // New function call
    // Clear form
    ['expenseDescription', 'expenseAmount', 'expenseNotes', 'expenseDate'].forEach(id => document.getElementById(id).value = '');
}

function loadExpenses() {
    const tripExpenses = expenses.filter(e => e.tripId === currentTripId);
    const expensesList = document.getElementById('expensesList');
    if (tripExpenses.length === 0) {
        expensesList.innerHTML = '<p>No expenses yet for this trip.</p>';
        return;
    }
    expensesList.innerHTML = tripExpenses.map(expense => `
        <div class="expense-item">
            <div class="expense-details">
                <strong>${expense.description}</strong>
                <div><span class="expense-category">${expense.category}</span><small>Paid by ${expense.paidBy} on ${expense.date}</small></div>
                ${expense.notes ? `<small>📝 ${expense.notes}</small>` : ''}
            </div>
            <div class="expense-amount">RM ${expense.amount.toFixed(2)}</div>
        </div>`).join('');
}

// Budget monitoring
function updateBudgetOverview() {
    const trip = trips.find(t => t.id === currentTripId);
    if(!trip) return;
    const tripExpenses = expenses.filter(e => e.tripId === currentTripId);
    const totalSpent = tripExpenses.reduce((sum, e) => sum + e.amount, 0);
    const remaining = trip.budget - totalSpent;
    const percentage = (totalSpent / trip.budget) * 100;

    document.getElementById('budgetOverview').innerHTML = `
        <div>
            <p><strong>Budget:</strong> RM ${trip.budget.toFixed(2)}</p>
            <p><strong>Spent:</strong> RM ${totalSpent.toFixed(2)}</p>
            <p><strong>Remaining:</strong> RM ${remaining.toFixed(2)}</p>
        </div>
        <div class="budget-bar"><div class="budget-fill ${percentage > 100 ? 'danger' : percentage > 80 ? 'warning' : ''}" style="width: ${Math.min(percentage, 100)}%"></div></div>
        <p><small>${percentage.toFixed(1)}% of budget used</small></p>
        ${percentage > 100 ? '<div class="warning-text danger">⚠️ Over Budget!</div>' : percentage > 80 ? '<div class="warning-text warning">⚠️ Approaching Budget Limit</div>' : ''}`;
    updateBudgetChart(tripExpenses);
}

function updateBudgetChart(tripExpenses) {
    const ctx = document.getElementById('budgetChart').getContext('2d');
    const isNightMode = document.body.classList.contains('night-mode');
    const legendColor = isNightMode ? '#e2e8f0' : '#333';

    const categoryTotals = tripExpenses.reduce((acc, exp) => {
        acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
        return acc;
    }, {});
    if (budgetChart) budgetChart.destroy();
    budgetChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: Object.keys(categoryTotals),
            datasets: [{ data: Object.values(categoryTotals), backgroundColor: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#43e97b'] }]
        },
        options: { 
            responsive: true, 
            maintainAspectRatio: false, 
            plugins: { 
                legend: { 
                    position: 'bottom',
                    labels: {
                        color: legendColor
                    }
                } 
            } 
        }
    });
}

// --- NEW: Cash Flow Chart ---
function updateCashFlowChart() {
    const trip = trips.find(t => t.id === currentTripId);
    if (!trip) return;

    const tripExpenses = expenses.filter(e => e.tripId === currentTripId);
    const transactionDetails = document.getElementById('transactionDetails');

    if (tripExpenses.length === 0) {
        transactionDetails.innerHTML = '<p>No expenses recorded to create a cash flow chart.</p>';
        if (cashFlowChart) cashFlowChart.destroy();
        return;
    }
    const isNightMode = document.body.classList.contains('night-mode');
    const gridColor = isNightMode ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    const textColor = isNightMode ? '#e2e8f0' : '#333';


    const ctx = document.getElementById('cashFlowChart').getContext('2d');
    if (cashFlowChart) {
        cashFlowChart.destroy();
    }
    
    const dates = [...new Set(tripExpenses.map(e => e.date))].sort();
    const participants = trip.participants;

    const datasets = participants.map(participant => {
        const cumulativeData = [];
        let runningTotal = 0;
        const participantExpenses = tripExpenses.filter(e => e.paidBy === participant);

        dates.forEach(date => {
            const expensesOnDate = participantExpenses.filter(e => e.date === date);
            if (expensesOnDate.length > 0) {
                runningTotal += expensesOnDate.reduce((sum, e) => sum + e.amount, 0);
            }
            cumulativeData.push(runningTotal);
        });
        
        // Simple color generation for participants
        const color = '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');

        return {
            label: `${participant}'s Payments`,
            data: cumulativeData,
            borderColor: color,
            backgroundColor: `${color}33`, // semi-transparent fill
            fill: true,
            tension: 0.1
        };
    });

    cashFlowChart = new Chart(ctx, {
        type: 'line',
        data: { labels: dates, datasets: datasets },
        options: {
            responsive: true, maintainAspectRatio: false,
            plugins: { 
                legend: { position: 'bottom', labels: { color: textColor } }, 
                title: { display: true, text: 'Cumulative Spending by Person', color: textColor } 
            },
            scales: { 
                y: { 
                    beginAtZero: true, 
                    ticks: { callback: value => `RM ${value}`, color: textColor },
                    grid: { color: gridColor }
                },
                x: {
                    ticks: { color: textColor },
                    grid: { color: gridColor }
                }
            },
            onClick: (e, elements) => {
                if (elements.length > 0) {
                    const dateIndex = elements[0].index;
                    const clickedDate = dates[dateIndex];
                    const expensesOnDate = tripExpenses.filter(ex => ex.date === clickedDate);
                    
                    transactionDetails.innerHTML = `<h4>Transactions on ${clickedDate}</h4>` +
                        expensesOnDate.map(ex => `
                        <div class="transaction-item">
                            <span>${ex.description} (<strong>${ex.paidBy}</strong>)</span>
                            <span class="transaction-amount">RM ${ex.amount.toFixed(2)}</span>
                        </div>`).join('') || '<p>No transactions on this date.</p>';
                }
            }
        }
    });
     transactionDetails.innerHTML = '<p>Click on a point in the chart to see transaction details for that day.</p>';
}

// Group management (minor changes for clarity)
function addParticipant() {
    const name = document.getElementById('participantName').value.trim();
    if (!name) return;
    const trip = trips.find(t => t.id === currentTripId);
    if (!trip.participants.includes(name)) {
        trip.participants.push(name);
        document.getElementById('participantName').value = '';
        updateParticipantsList();
        updateExpenseModal();
        updateGroupOverview();
    }
}

function removeParticipant(name) {
    const trip = trips.find(t => t.id === currentTripId);
    trip.participants = trip.participants.filter(p => p !== name && p !== currentUser.name);
    updateParticipantsList();
    updateExpenseModal();
    updateGroupOverview();
}

function updateParticipantsList() {
    const trip = trips.find(t => t.id === currentTripId);
    document.getElementById('participantsList').innerHTML = trip.participants.map(p => `
        <div class="participant-item">
            <span>${p} ${p === currentUser.name ? '(You)' : ''}</span>
            ${p !== currentUser.name ? `<button class="btn-tiny btn-danger" onclick="removeParticipant('${p}')">X</button>` : ''}
        </div>`).join('');
    updateBalances();
}

function updateBalances() {
    const trip = trips.find(t => t.id === currentTripId);
    const tripExpenses = expenses.filter(e => e.tripId === currentTripId);
    const balances = trip.participants.reduce((acc, p) => ({ ...acc, [p]: 0 }), {});

    tripExpenses.forEach(expense => {
        const shareAmount = expense.amount / expense.sharedWith.length;
        balances[expense.paidBy] += expense.amount;
        expense.sharedWith.forEach(person => { balances[person] -= shareAmount; });
    });

    document.getElementById('balancesList').innerHTML = Object.entries(balances).map(([person, balance]) => `
        <div class="participant-item">
            <span>${person}</span>
            <span class="${balance > 0 ? 'balance-positive' : balance < 0 ? 'balance-negative' : ''}">
                ${balance >= 0 ? '+' : ''}RM ${balance.toFixed(2)}
            </span>
        </div>`).join('');
}

function updateGroupOverview() {
    const trip = trips.find(t => t.id === currentTripId);
    if (!trip) return;
    const totalExpenses = expenses.filter(e => e.tripId === currentTripId).reduce((sum, e) => sum + e.amount, 0);
    const perPersonAverage = trip.participants.length > 0 ? totalExpenses / trip.participants.length : 0;
    document.getElementById('groupOverview').innerHTML = `
        <p><strong>Participants:</strong> ${trip.participants.length}</p>
        <p><strong>Total Group Expenses:</strong> RM ${totalExpenses.toFixed(2)}</p>
        <p><strong>Average per Person:</strong> RM ${perPersonAverage.toFixed(2)}</p>
        <p><small>Click "Manage Travel Buddies" to see detailed balances.</small></p>`;
}

function updateExpenseModal() {
    const trip = trips.find(t => t.id === currentTripId);
    if (!trip) return;
    document.getElementById('expensePaidBy').innerHTML = trip.participants.map(p => `<option value="${p}">${p}</option>`).join('');
    document.getElementById('expenseSharedWith').innerHTML = trip.participants.map(p => `<label><input type="checkbox" value="${p}" checked> ${p}</label>`).join('');
    // Set default date to today for new expenses
    document.getElementById('expenseDate').valueAsDate = new Date();
}

// --- NEW: Dynamic Travel Tips ---
function renderTips(destination) {
    const tipsContainer = document.getElementById('tipsContainer');
    const data = destinationsData[destination] || destinationsData.default;
    const categories = Object.keys(data).filter(key => data[key].length > 0);

    if (categories.length === 0) {
        tipsContainer.innerHTML = `<p>No specific recommendations found for ${destination}.</p>`;
        return;
    }

    // Create tabs and content area
    tipsContainer.innerHTML = `
        <div class="tips-tabs">
            ${categories.map(cat => `<button class="tip-tab" data-category="${cat}">${cat.charAt(0).toUpperCase() + cat.slice(1)}</button>`).join('')}
        </div>
        <div class="tips-content"></div>
    `;

    const tabs = tipsContainer.querySelectorAll('.tip-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderCategoryContent(tab.dataset.category, data);
        });
    });

    // Activate the first tab by default
    tabs[0].classList.add('active');
    renderCategoryContent(categories[0], data);
}

function renderCategoryContent(category, data) {
    const contentDiv = document.querySelector('.tips-content');
    const items = data[category];

    if (!items || items.length === 0) {
        contentDiv.innerHTML = `<p>No recommendations for this category.</p>`;
        return;
    }

    contentDiv.innerHTML = items.map(item => `
        <div class="recommendation-card">
            <div class="recommendation-header">
                <strong>${item.name}</strong>
                <div class="recommendation-rating" title="${item.rating} stars">
                    ${'★'.repeat(Math.floor(item.rating))}${'☆'.repeat(5 - Math.floor(item.rating))}
                </div>
            </div>
            <div class="recommendation-details">
                <span>💰 Avg. Expense: RM ${item.avgExpense}</span>
                <span>🕒 Hours: ${item.operatingHours}</span>
                <span>📅 Days: ${item.operatingDays}</span>
            </div>
        </div>
    `).join('');
}


// Export functions (no changes)
function exportToPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const trip = trips.find(t => t.id === currentTripId);
    const tripExpenses = expenses.filter(e => e.tripId === currentTripId);
    doc.setFontSize(20);
    doc.text(`${trip.name} - Expense Report`, 20, 30);
    doc.setFontSize(12);
    doc.text(`Destination: ${trip.destination}`, 20, 50);
    doc.text(`Dates: ${trip.startDate} to ${trip.endDate}`, 20, 60);
    const totalSpent = tripExpenses.reduce((sum, e) => sum + e.amount, 0);
    doc.text(`Budget: RM ${trip.budget.toFixed(2)}`, 20, 70);
    doc.text(`Total Spent: RM ${totalSpent.toFixed(2)}`, 20, 80);
    doc.text('Expenses:', 20, 100);
    let yPos = 110;
    tripExpenses.forEach(expense => {
        if (yPos > 250) { doc.addPage(); yPos = 30; }
        doc.text(`${expense.date} - ${expense.description} (RM ${expense.amount.toFixed(2)})`, 20, yPos);
        yPos += 10;
    });
    doc.save(`${trip.name}-report.pdf`);
}

function exportToCSV() {
    const trip = trips.find(t => t.id === currentTripId);
    const tripExpenses = expenses.filter(e => e.tripId === currentTripId);
    let csv = 'Date,Description,Category,Amount,Paid By,Shared With,Notes\n';
    tripExpenses.forEach(e => {
        csv += `${e.date},"${e.description}","${e.category}",${e.amount},"${e.paidBy}","${e.sharedWith.join('; ')}","${e.notes || ''}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = window.URL.createObjectURL(blob);
    a.download = `${trip.name}-expenses.csv`;
    a.click();
    window.URL.revokeObjectURL(a.href);
}

// Modal functions
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
    if (modalId === 'expenseModal') updateExpenseModal();
    else if (modalId === 'participantsModal') updateParticipantsList();
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Load user data
function loadUserData() {
    const userTrips = trips.filter(t => t.userId === currentUser.id);
    const tripsList = document.getElementById('tripsList');
    if (userTrips.length === 0) {
        tripsList.innerHTML = '<p>No trips yet. Create one to get started!</p>';
        return;
    }
    tripsList.innerHTML = userTrips.map(trip => `
        <div class="trip-item" onclick="selectTrip(${trip.id})">
            <strong>${trip.name}</strong>
            <p>📍 ${trip.destination}</p>
            <p>📅 ${trip.startDate} to ${trip.endDate}</p>
        </div>`).join('');
}
