
const indianStates = [
    {
        name: "Andhra Pradesh",
        capital: "Amaravati",
        region: "South India",
        icon: "🌊",
        description: "Explore beautiful beaches, historic temples and scenic coastal destinations.",
        attractions: ["Tirupati", "Visakhapatnam", "Araku Valley", "Amaravati"],
        food: ["Gongura Pachadi", "Pulihora", "Andhra Biryani"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses", "Road trips"]
    },
    {
        name: "Arunachal Pradesh",
        capital: "Itanagar",
        region: "North East India",
        icon: "🏔️",
        description: "Discover Himalayan landscapes, monasteries and peaceful mountain villages.",
        attractions: ["Tawang", "Ziro Valley", "Bomdila", "Sela Pass"],
        food: ["Thukpa", "Momos", "Zan"],
        bestTime: "October to April",
        transport: ["Flights", "Road trips", "Buses"]
    },
    {
        name: "Assam",
        capital: "Dispur",
        region: "North East India",
        icon: "🦏",
        description: "Experience tea gardens, wildlife, river islands and Assamese culture.",
        attractions: ["Kaziranga", "Majuli", "Guwahati", "Sivasagar"],
        food: ["Assam Laksa", "Masor Tenga", "Pitha"],
        bestTime: "October to April",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Bihar",
        capital: "Patna",
        region: "East India",
        icon: "🛕",
        description: "Visit important Buddhist destinations and explore ancient Indian history.",
        attractions: ["Bodh Gaya", "Nalanda", "Rajgir", "Patna"],
        food: ["Litti Chokha", "Thekua", "Khaja"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Chhattisgarh",
        capital: "Raipur",
        region: "Central India",
        icon: "🌳",
        description: "Explore waterfalls, forests, tribal culture and natural landscapes.",
        attractions: ["Chitrakote Falls", "Tirathgarh Falls", "Sirpur", "Mainpat"],
        food: ["Chana Samosa", "Bafauri", "Faraa"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Goa",
        capital: "Panaji",
        region: "West India",
        icon: "🏖️",
        description: "Enjoy beaches, Portuguese architecture, nightlife and coastal cuisine.",
        attractions: ["Baga Beach", "Calangute", "Old Goa", "Dudhsagar Falls"],
        food: ["Goan Fish Curry", "Bebinca", "Vindaloo"],
        bestTime: "November to February",
        transport: ["Flights", "Trains", "Buses", "Ferries"]
    },
    {
        name: "Gujarat",
        capital: "Gandhinagar",
        region: "West India",
        icon: "🦁",
        description: "Discover the Rann of Kutch, heritage cities, temples and wildlife.",
        attractions: ["Rann of Kutch", "Statue of Unity", "Gir National Park", "Somnath"],
        food: ["Dhokla", "Thepla", "Undhiyu"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Haryana",
        capital: "Chandigarh",
        region: "North India",
        icon: "🌾",
        description: "Experience historic places, countryside and modern urban destinations.",
        attractions: ["Kurukshetra", "Sultanpur National Park", "Morni Hills", "Gurugram"],
        food: ["Bajra Khichdi", "Hara Dhania Cholia", "Kachri Ki Sabzi"],
        bestTime: "October to March",
        transport: ["Flights via nearby airports", "Trains", "Buses"]
    },
    {
        name: "Himachal Pradesh",
        capital: "Shimla",
        region: "North India",
        icon: "🏔️",
        description: "Enjoy mountain holidays, snow-covered peaks and beautiful valleys.",
        attractions: ["Manali", "Shimla", "Dharamshala", "Spiti Valley"],
        food: ["Dham", "Siddu", "Babru"],
        bestTime: "March to June and October to February",
        transport: ["Flights", "Trains", "Buses", "Road trips"]
    },
    {
        name: "Jharkhand",
        capital: "Ranchi",
        region: "East India",
        icon: "🌲",
        description: "Discover forest landscapes, waterfalls and cultural heritage.",
        attractions: ["Hundru Falls", "Netarhat", "Deoghar", "Betla National Park"],
        food: ["Dhuska", "Rugra", "Thekua"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Karnataka",
        capital: "Bengaluru",
        region: "South India",
        icon: "🏛️",
        description: "Explore royal palaces, technology cities, beaches and coffee plantations.",
        attractions: ["Mysuru Palace", "Hampi", "Coorg", "Gokarna"],
        food: ["Bisi Bele Bath", "Mysore Pak", "Neer Dosa"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Kerala",
        capital: "Thiruvananthapuram",
        region: "South India",
        icon: "🌴",
        description: "Experience backwaters, beaches, hill stations and green landscapes.",
        attractions: ["Alleppey", "Munnar", "Kochi", "Wayanad"],
        food: ["Appam", "Puttu", "Kerala Sadya"],
        bestTime: "September to March",
        transport: ["Flights", "Trains", "Buses", "Boats"]
    },
    {
        name: "Madhya Pradesh",
        capital: "Bhopal",
        region: "Central India",
        icon: "🐅",
        description: "Discover India's heart through wildlife, heritage, temples and historic cities.",
        attractions: ["Khajuraho", "Sanchi", "Pachmarhi", "Kanha National Park", "Ujjain", "Bhopal"],
        food: ["Poha", "Bhutte Ka Kees", "Dal Bafla", "Malpua"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses", "Road trips"]
    },
    {
        name: "Maharashtra",
        capital: "Mumbai",
        region: "West India",
        icon: "🏙️",
        description: "Explore Mumbai, historic forts, hill stations and the Konkan coastline.",
        attractions: ["Mumbai", "Ajanta Caves", "Ellora Caves", "Lonavala", "Mahabaleshwar"],
        food: ["Vada Pav", "Misal Pav", "Puran Poli"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Manipur",
        capital: "Imphal",
        region: "North East India",
        icon: "🌺",
        description: "Discover Loktak Lake, traditional culture and scenic green hills.",
        attractions: ["Loktak Lake", "Imphal", "Kangla Fort", "Keibul Lamjao National Park"],
        food: ["Eromba", "Chamthong", "Singju"],
        bestTime: "October to March",
        transport: ["Flights", "Buses", "Road trips"]
    },
    {
        name: "Meghalaya",
        capital: "Shillong",
        region: "North East India",
        icon: "🌧️",
        description: "Explore living root bridges, waterfalls, caves and green mountain valleys.",
        attractions: ["Cherrapunji", "Dawki", "Shillong", "Mawlynnong"],
        food: ["Jadoh", "Dohneiiong", "Tungrymbai"],
        bestTime: "October to April",
        transport: ["Flights via nearby airports", "Buses", "Road trips"]
    },
    {
        name: "Mizoram",
        capital: "Aizawl",
        region: "North East India",
        icon: "🌄",
        description: "Enjoy peaceful hill towns, traditional villages and beautiful viewpoints.",
        attractions: ["Aizawl", "Reiek", "Vantawng Falls", "Tam Dil"],
        food: ["Bai", "Sawhchiar", "Misa Mach Poora"],
        bestTime: "October to March",
        transport: ["Flights", "Buses", "Road trips"]
    },
    {
        name: "Nagaland",
        capital: "Kohima",
        region: "North East India",
        icon: "🎭",
        description: "Experience indigenous traditions, mountain landscapes and colourful festivals.",
        attractions: ["Kohima", "Dzukou Valley", "Mokokchung", "Khonoma"],
        food: ["Smoked Pork", "Axone", "Galho"],
        bestTime: "October to May",
        transport: ["Flights via nearby airports", "Buses", "Road trips"]
    },
    {
        name: "Odisha",
        capital: "Bhubaneswar",
        region: "East India",
        icon: "🛕",
        description: "Discover ancient temples, beaches, wildlife and traditional art.",
        attractions: ["Puri", "Konark Sun Temple", "Chilika Lake", "Bhubaneswar"],
        food: ["Pakhala Bhata", "Dalma", "Chhena Poda"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Punjab",
        capital: "Chandigarh",
        region: "North India",
        icon: "🌾",
        description: "Experience Sikh heritage, lively cities and famous Punjabi cuisine.",
        attractions: ["Golden Temple", "Wagah Border", "Jallianwala Bagh", "Anandpur Sahib"],
        food: ["Sarson Da Saag", "Makki Di Roti", "Amritsari Kulcha"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Rajasthan",
        capital: "Jaipur",
        region: "North West India",
        icon: "🏰",
        description: "Explore royal palaces, desert landscapes, forts and colourful markets.",
        attractions: ["Jaipur", "Udaipur", "Jaisalmer", "Jodhpur", "Ranthambore"],
        food: ["Dal Baati Churma", "Ghewar", "Laal Maas"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Sikkim",
        capital: "Gangtok",
        region: "North East India",
        icon: "🏔️",
        description: "Discover Himalayan scenery, monasteries and mountain lakes.",
        attractions: ["Gangtok", "Tsomgo Lake", "Nathula Pass", "Pelling"],
        food: ["Momos", "Thukpa", "Gundruk"],
        bestTime: "March to May and October to December",
        transport: ["Flights via nearby airports", "Road trips"]
    },
    {
        name: "Tamil Nadu",
        capital: "Chennai",
        region: "South India",
        icon: "🛕",
        description: "Explore magnificent temples, classical culture and beautiful coastlines.",
        attractions: ["Madurai", "Rameswaram", "Ooty", "Mahabalipuram", "Chennai"],
        food: ["Dosa", "Idli", "Pongal", "Chettinad Chicken"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Telangana",
        capital: "Hyderabad",
        region: "South India",
        icon: "💎",
        description: "Experience historic forts, modern Hyderabad and traditional Deccan cuisine.",
        attractions: ["Charminar", "Golconda Fort", "Ramoji Film City", "Warangal"],
        food: ["Hyderabadi Biryani", "Haleem", "Qubani Ka Meetha"],
        bestTime: "October to February",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Tripura",
        capital: "Agartala",
        region: "North East India",
        icon: "🏞️",
        description: "Explore royal palaces, temples, lakes and green landscapes.",
        attractions: ["Ujjayanta Palace", "Neermahal", "Unakoti", "Jampui Hills"],
        food: ["Mui Borok", "Chakhwi", "Wahan Mosdeng"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Uttar Pradesh",
        capital: "Lucknow",
        region: "North India",
        icon: "🕌",
        description: "Discover the Taj Mahal, sacred cities and historic Mughal architecture.",
        attractions: ["Agra", "Varanasi", "Lucknow", "Prayagraj", "Ayodhya"],
        food: ["Tunday Kebab", "Petha", "Bedai", "Banarasi Chaat"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Uttarakhand",
        capital: "Dehradun",
        region: "North India",
        icon: "🏕️",
        description: "Enjoy Himalayan adventures, pilgrimage destinations and peaceful hill stations.",
        attractions: ["Rishikesh", "Mussoorie", "Nainital", "Auli", "Kedarnath"],
        food: ["Kafuli", "Aloo Ke Gutke", "Bal Mithai"],
        bestTime: "March to June and September to November",
        transport: ["Flights", "Trains", "Buses", "Road trips"]
    },
    {
        name: "West Bengal",
        capital: "Kolkata",
        region: "East India",
        icon: "🐅",
        description: "Experience Kolkata's heritage, Himalayan tea gardens and the Sundarbans.",
        attractions: ["Kolkata", "Darjeeling", "Sundarbans", "Digha", "Kalimpong"],
        food: ["Macher Jhol", "Rasgulla", "Mishti Doi"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    }
];

const indianTerritories = [
    {
        name: "Andaman and Nicobar Islands",
        capital: "Sri Vijaya Puram",
        region: "Bay of Bengal",
        icon: "🏝️",
        description: "Explore tropical islands, coral reefs, beaches and marine life.",
        attractions: ["Swaraj Dweep", "Shaheed Dweep", "Cellular Jail", "Radhanagar Beach"],
        food: ["Seafood Curry", "Fish Fry", "Coconut-based Dishes"],
        bestTime: "October to May",
        transport: ["Flights", "Ferries", "Boats"],
        note: "Sri Vijaya Puram was formerly known as Port Blair."
    },
    {
        name: "Chandigarh",
        capital: "Chandigarh",
        region: "North India",
        icon: "🌳",
        description: "Discover planned urban design, gardens and modern architecture.",
        attractions: ["Rock Garden", "Sukhna Lake", "Rose Garden", "Capitol Complex"],
        food: ["Chole Bhature", "Punjabi Thali", "Amritsari Kulcha"],
        bestTime: "October to March",
        transport: ["Flights", "Trains", "Buses"]
    },
    {
        name: "Dadra and Nagar Haveli and Daman and Diu",
        capital: "Daman",
        region: "Western India",
        icon: "🌊",
        description: "Enjoy coastal heritage, beaches, forests and Portuguese-era architecture.",
        attractions: ["Devka Beach", "Diu Fort", "Silvassa", "Jampore Beach"],
        food: ["Seafood", "Gujarati Thali", "Local Coastal Dishes"],
        bestTime: "October to March",
        transport: ["Flights via nearby airports", "Trains", "Buses"]
    },
    {
        name: "Delhi",
        capital: "New Delhi",
        region: "North India",
        icon: "🏛️",
        description: "Explore India's capital with historic monuments, markets and modern attractions.",
        attractions: ["Red Fort", "India Gate", "Qutub Minar", "Humayun's Tomb", "Lotus Temple"],
        food: ["Chole Bhature", "Paratha", "Chaat", "Butter Chicken"],
        bestTime: "October to March",
        transport: ["Flights", "Metro", "Trains", "Buses"]
    },
    {
        name: "Jammu and Kashmir",
        capital: "Srinagar (summer), Jammu (winter)",
        region: "North India",
        icon: "🏔️",
        description: "Experience mountain valleys, lakes, gardens and Himalayan landscapes.",
        attractions: ["Dal Lake", "Gulmarg", "Pahalgam", "Vaishno Devi"],
        food: ["Rogan Josh", "Kahwa", "Yakhni"],
        bestTime: "March to October",
        transport: ["Flights", "Trains to Jammu", "Buses", "Road trips"]
    },
    {
        name: "Ladakh",
        capital: "Leh",
        region: "Himalayan Region",
        icon: "⛰️",
        description: "Discover high-altitude lakes, mountain passes and Buddhist monasteries.",
        attractions: ["Pangong Lake", "Nubra Valley", "Leh Palace", "Tso Moriri"],
        food: ["Thukpa", "Momos", "Skyu"],
        bestTime: "May to September",
        transport: ["Flights", "Road trips"]
    },
    {
        name: "Lakshadweep",
        capital: "Kavaratti",
        region: "Arabian Sea",
        icon: "🐠",
        description: "Enjoy clear waters, coral islands, snorkelling and peaceful beaches.",
        attractions: ["Agatti", "Bangaram", "Kavaratti", "Kadmat"],
        food: ["Tuna Curry", "Coconut Rice", "Seafood"],
        bestTime: "October to March",
        transport: ["Flights", "Ships", "Boats"],
        note: "Entry permits and transport arrangements may be required."
    },
    {
        name: "Puducherry",
        capital: "Puducherry",
        region: "South India",
        icon: "🏖️",
        description: "Explore French-inspired streets, seaside promenades and peaceful cafés.",
        attractions: ["White Town", "Auroville", "Paradise Beach", "Promenade Beach"],
        food: ["French-inspired Cuisine", "South Indian Meals", "Seafood"],
        bestTime: "October to March",
        transport: ["Flights via nearby airports", "Trains", "Buses"]
    }
];

console.log("TripEasy destination data loaded.");
console.log("Total States:", indianStates.length);
console.log("Total Union Territories:", indianTerritories.length);
