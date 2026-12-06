/**
 * Aurelia - Destination Data
 * Single source of truth for all destination content.
 */
const DESTINATIONS = [
  {
    id: "marrakech",
    name: "Marrakech",
    country: "Morocco",
    continent: "Africa",
    category: "Cultural Experiences",
    shortDescription: "A sensory tapestry of souks, gardens, and rose-hued palaces beneath the Atlas Mountains.",
    description: "Marrakech is a city that awakens every sense. Within its ancient medina, labyrinthine souks brim with spices, handwoven rugs, and lantern light, while serene riads offer quiet refuge behind carved wooden doors. Beyond the city walls, the snow-dusted Atlas Mountains frame the horizon, and the Agafay Desert glows at sunset. From the call to prayer echoing over Jemaa el-Fnaa to the tranquil symmetry of Jardin Majorelle, Marrakech blends tradition and artistry into an unforgettable journey.",
    image: "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "March to May and September to November",
    attractions: ["Jemaa el-Fnaa", "Bahia Palace", "Jardin Majorelle", "Koutoubia Mosque", "Saadian Tombs"],
    activities: ["Wander the medina souks", "Stay in a traditional riad", "Sunset dinner in the Agafay Desert", "Visit a traditional hammam", "Day trip to the Atlas Mountains"],
    tips: ["Dress modestly when visiting religious sites.", "Agree on taxi fares before riding or ask for the meter.", "Carry small cash for souk purchases and tipping."],
    lat: 31.6295,
    lng: -7.9811,
    popularity: 92
  },
  {
    id: "chefchaouen",
    name: "Chefchaouen",
    country: "Morocco",
    continent: "Africa",
    category: "Mountains",
    shortDescription: "The Blue Pearl of Morocco, nestled in the Rif Mountains with dreamlike azure streets.",
    description: "Chefchaouen is a mountain town painted in every shade of blue, from soft powder to deep indigo. Tucked into the Rif Mountains, its calm medina feels worlds away from the bustle of larger cities. Wander cobbled alleys draped in bougainvillea, sip mint tea in the sunlit plaza of Uta el-Hammam, and hike to the Spanish Mosque for a panoramic sunset over the blue-washed valley. Chefchaouen is a place to slow down, breathe deeply, and savor simple beauty.",
    image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1569383746724-6f1b882b8f46?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "April to June and September to October",
    attractions: ["Blue Medina", "Uta el-Hammam Square", "Kasbah Museum", "Spanish Mosque", "Ras El Maa Waterfall"],
    activities: ["Photograph the blue alleyways at sunrise", "Hike to the Spanish Mosque for sunset", "Shop for local woven blankets", "Enjoy traditional tagine at a rooftop cafe", "Day hike in Talassemtane National Park"],
    tips: ["Mornings are quietest for photos in the medina.", "Bring comfortable shoes for steep, cobbled streets.", "Carry cash as many small shops don't accept cards."],
    lat: 35.1688,
    lng: -5.2684,
    popularity: 84
  },
  {
    id: "santorini",
    name: "Santorini",
    country: "Greece",
    continent: "Europe",
    category: "Beaches",
    shortDescription: "Iconic whitewashed villages perched above a volcanic caldera and the endless Aegean blue.",
    description: "Santorini is the postcard-perfect jewel of the Cyclades, where whitewashed villages cascade down volcanic cliffs toward a sapphire sea. Famous for its legendary sunsets in Oia, the island offers far more than views: ancient ruins at Akrotiri, volcanic beaches in striking red and black, and vineyards producing crisp Assyrtiko wine. Whether you're sailing the caldera or lingering over a cliffside dinner, Santorini is romance and wonder in equal measure.",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1601581875039-e899893d520c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "April to June and September to October",
    attractions: ["Oia Village", "Fira Caldera Views", "Akrotiri Archaeological Site", "Red Beach", "Pyrgos Village"],
    activities: ["Watch the sunset in Oia", "Sail the caldera on a catamaran", "Wine tasting at local vineyards", "Hike from Fira to Oia", "Relax on Perissa Black Sand Beach"],
    tips: ["Book sunset dinners in Oia well in advance.", "Visit popular spots early morning to avoid crowds.", "Rent an ATV or car to explore beyond the main towns."],
    lat: 36.3932,
    lng: 25.4615,
    popularity: 97
  },
  {
    id: "kyoto",
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    category: "Cultural Experiences",
    shortDescription: "Japan's timeless cultural heart, where ancient temples, bamboo groves, and tea rituals endure.",
    description: "Kyoto is the soul of traditional Japan, a city of over a thousand temples, exquisite gardens, and geisha districts that whisper of centuries past. Walk through the vermilion torii gates of Fushimi Inari, find stillness in the Arashiyama Bamboo Grove, and witness the golden shimmer of Kinkaku-ji reflected in its pond. In spring, cherry blossoms frame the Philosopher's Path; in autumn, maple leaves set the hills ablaze. Kyoto invites you to experience beauty with intention.",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "March to May and October to November",
    attractions: ["Fushimi Inari Shrine", "Kinkaku-ji (Golden Pavilion)", "Arashiyama Bamboo Grove", "Kiyomizu-dera", "Gion District"],
    activities: ["Participate in a traditional tea ceremony", "Walk the Philosopher's Path", "Explore Nishiki Market", "Dress in a kimono and stroll Higashiyama", "Visit a zen garden at dawn"],
    tips: ["Visit Fushimi Inari early morning to avoid crowds.", "Carry cash; some temples and small shops are cash-only.", "Be respectful when photographing in Gion and temple grounds."],
    lat: 35.0116,
    lng: 135.7681,
    popularity: 95
  },
  {
    id: "bali",
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    category: "Nature",
    shortDescription: "The Island of the Gods, where lush rice terraces, temples, and surf meet soulful serenity.",
    description: "Bali is a living masterpiece of nature and spirituality. Emerald rice terraces cascade down hillsides in Ubud, ancient temples perch on sea cliffs at Uluwatu, and the scent of frangipani drifts through village streets. Beyond its famous beaches, Bali offers jungle waterfalls, volcanic sunrises on Mount Batur, and a wellness culture that nourishes body and mind. It's a destination that invites both adventure and deep restoration.",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1539367628448-4bc5c9d171c8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "April to October (dry season)",
    attractions: ["Tegallalang Rice Terraces", "Uluwatu Temple", "Ubud Monkey Forest", "Tirta Empul Temple", "Mount Batur"],
    activities: ["Sunrise trek on Mount Batur", "Balinese cooking class in Ubud", "Surf lessons in Canggu", "Visit a jungle waterfall", "Relax with a traditional Balinese massage"],
    tips: ["Hire a local driver for flexible day trips.", "Respect temple dress codes (sarongs are often provided).", "Stay hydrated and use reef-safe sunscreen."],
    lat: -8.3405,
    lng: 115.0920,
    popularity: 96
  },
  {
    id: "cappadocia",
    name: "Cappadocia",
    country: "Turkey",
    continent: "Asia",
    category: "Nature",
    shortDescription: "A surreal landscape of fairy chimneys, cave dwellings, and sunrise hot-air balloons.",
    description: "Cappadocia feels like another planet, sculpted by wind and time into whimsical fairy chimneys, honeycombed hills, and hidden valleys. At dawn, hundreds of hot-air balloons drift above the otherworldly landscape in a spectacle unlike anywhere else on Earth. Beneath the surface, ancient underground cities and rock-cut churches reveal a rich human history. Stay in a cave hotel, hike the Rose Valley, and let Cappadocia's magic unfold slowly.",
    image: "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1570939274717-7eda259b50ed?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "April to June and September to October",
    attractions: ["Göreme Open-Air Museum", "Uchisar Castle", "Derinkuyu Underground City", "Love Valley", "Pasabag (Monks Valley)"],
    activities: ["Hot-air balloon ride at sunrise", "Hike through Rose and Red Valleys", "Stay in a cave hotel", "Explore underground cities", "Watch sunset from Uchisar Castle"],
    tips: ["Book balloon flights early; they sell out and depend on weather.", "Bring layers — mornings and evenings can be chilly.", "Wear sturdy shoes for valley hikes on uneven terrain."],
    lat: 38.6431,
    lng: 34.8289,
    popularity: 93
  },
  {
    id: "paris",
    name: "Paris",
    country: "France",
    continent: "Europe",
    category: "Cities",
    shortDescription: "The City of Light, where grand boulevards, art, and café culture define timeless elegance.",
    description: "Paris is a city that lives up to its legend. Its grand boulevards, iconic monuments, and intimate neighborhood cafés create a rhythm that is both sophisticated and deeply human. Admire masterpieces at the Louvre, stroll along the Seine at golden hour, and savor a perfect croissant in Le Marais. From the iron lace of the Eiffel Tower to the bohemian spirit of Montmartre, Paris rewards every curious wanderer with moments of pure beauty.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1471623432079-b009d30b6729?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1431274172761-fca41d930114?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "April to June and September to October",
    attractions: ["Eiffel Tower", "Louvre Museum", "Montmartre & Sacré-Cœur", "Musée d'Orsay", "Palace of Versailles"],
    activities: ["Picnic along the Seine", "Explore Le Marais boutiques and cafés", "Sunset cruise on the Seine", "Visit a morning pastry market", "Day trip to Versailles gardens"],
    tips: ["Book major museum tickets online to skip long lines.", "Learn a few basic French phrases — locals appreciate it.", "Use the metro for fast, affordable travel across the city."],
    lat: 48.8566,
    lng: 2.3522,
    popularity: 98
  },
  {
    id: "amalfi-coast",
    name: "Amalfi Coast",
    country: "Italy",
    continent: "Europe",
    category: "Luxury Escapes",
    shortDescription: "A dramatic Mediterranean coastline of cliffside villages, lemon groves, and azure waters.",
    description: "The Amalfi Coast is Italy at its most cinematic. Pastel villages cling to cliffs above the Tyrrhenian Sea, connected by winding roads with breathtaking views at every turn. Spend your days wandering the tiled streets of Positano, savoring limoncello in Amalfi, and taking a boat to the glamorous island of Capri. With its sun-drenched terraces, fragrant lemon groves, and effortless dolce vita, this coastline is a celebration of la bella vita.",
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1612698093158-e07ac200d44e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "May to June and September",
    attractions: ["Positano", "Ravello Gardens", "Amalfi Cathedral", "Path of the Gods", "Capri Island"],
    activities: ["Boat trip along the coast to Capri", "Hike the Path of the Gods", "Limoncello tasting in Amalfi", "Dine at a cliffside restaurant", "Swim in hidden coves"],
    tips: ["Travel by ferry to avoid crowded coastal roads.", "Book accommodations months ahead for summer.", "Pack light — many towns have steep stairs and cobblestones."],
    lat: 40.6333,
    lng: 14.6029,
    popularity: 94
  },
  {
    id: "maldives",
    name: "Maldives",
    country: "Maldives",
    continent: "Asia",
    category: "Luxury Escapes",
    shortDescription: "A paradise of overwater villas, turquoise lagoons, and pristine coral reefs.",
    description: "The Maldives is the very definition of barefoot luxury. Scattered across the Indian Ocean, its atolls offer powder-white sands, crystalline lagoons, and some of the world's most vibrant coral reefs. Wake in an overwater villa to the sound of gentle waves, snorkel alongside manta rays, and end the day with a private dinner on the beach. Whether for romance, relaxation, or underwater adventure, the Maldives is an escape like no other.",
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1551918120-9739cb430c6d?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "November to April (dry season)",
    attractions: ["Male City", "Vaadhoo Island (Sea of Stars)", "Banana Reef", "Maafushi Island", "Hanifaru Bay"],
    activities: ["Snorkel or dive with manta rays", "Stay in an overwater bungalow", "Sunset dolphin cruise", "Private sandbank picnic", "Spa treatment over the lagoon"],
    tips: ["Choose your atoll based on the experience you want (surfing, diving, seclusion).", "Pack reef-safe sunscreen to protect marine life.", "Consider a seaplane transfer for unforgettable aerial views."],
    lat: 3.2028,
    lng: 73.2207,
    popularity: 96
  },
  {
    id: "swiss-alps",
    name: "Swiss Alps",
    country: "Switzerland",
    continent: "Europe",
    category: "Mountains",
    shortDescription: "Majestic peaks, storybook villages, and pristine alpine air in the heart of Europe.",
    description: "The Swiss Alps are a grand natural cathedral of snow-capped peaks, emerald valleys, and crystal-clear lakes. From the iconic Matterhorn above Zermatt to the flower-filled meadows of Grindelwald, every view feels like a painting. Ride scenic trains through dramatic mountain passes, ski world-class slopes, or simply breathe in the pure alpine air from a chalet balcony. The Swiss Alps offer year-round beauty and a sense of awe that never fades.",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "December to March for skiing, June to September for hiking",
    attractions: ["Matterhorn (Zermatt)", "Jungfraujoch", "Lake Lucerne", "Grindelwald", "Château de Chillon"],
    activities: ["Scenic ride on the Glacier Express", "Skiing or snowboarding in Zermatt", "Hike the Eiger Trail", "Paragliding over Interlaken", "Fondue dinner in a mountain chalet"],
    tips: ["Get a Swiss Travel Pass for seamless train and cable car travel.", "Weather changes fast in the mountains — pack layers.", "Book mountain excursions early in peak season."],
    lat: 46.8182,
    lng: 8.2275,
    popularity: 91
  },
  {
    id: "petra",
    name: "Petra",
    country: "Jordan",
    continent: "Asia",
    category: "Cultural Experiences",
    shortDescription: "The legendary Rose City, carved into sandstone cliffs by the ancient Nabataeans.",
    description: "Petra is one of the world's most awe-inspiring archaeological wonders. Hidden within rose-red sandstone canyons, this ancient Nabataean city reveals itself dramatically as you walk through the narrow Siq to the iconic Treasury. But Petra is far more than a single monument — it's a vast city of tombs, temples, and trails carved into rock. Climb to the Monastery for sweeping views, and stay after dark for the magical candlelit Petra by Night experience.",
    image: "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1548786811-dd6e453ccca7?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1579606032821-4e6161c81bd3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1547235001-d703406d3f17?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "March to May and September to November",
    attractions: ["The Treasury (Al-Khazneh)", "The Monastery (Ad-Deir)", "The Siq", "Royal Tombs", "High Place of Sacrifice"],
    activities: ["Walk the Siq at sunrise to the Treasury", "Hike up to the Monastery", "Experience Petra by Night", "Explore the Royal Tombs", "Visit Little Petra"],
    tips: ["Start early to beat the heat and crowds.", "Wear sturdy walking shoes — you'll walk a lot on uneven ground.", "Bring water and sun protection; shade is limited."],
    lat: 30.3285,
    lng: 35.4444,
    popularity: 90
  },
  {
    id: "zanzibar",
    name: "Zanzibar",
    country: "Tanzania",
    continent: "Africa",
    category: "Beaches",
    shortDescription: "An exotic Spice Island of white sands, turquoise waters, and rich Swahili culture.",
    description: "Zanzibar is a tropical dream infused with history and spice. Off the coast of Tanzania, this archipelago enchants with powdery white beaches, warm turquoise waters, and the winding alleys of UNESCO-listed Stone Town. The island's Swahili culture reflects centuries of African, Arab, and European influences, tasted in its cuisine and felt in its music. From spice farm tours to dhow sunset cruises, Zanzibar is both a beach paradise and a cultural treasure.",
    image: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1600&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1534759846116-5799c33ce22a?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80"
    ],
    bestTime: "June to October and December to February",
    attractions: ["Stone Town", "Nungwi Beach", "Jozani Forest", "Prison Island", "Paje Beach"],
    activities: ["Spice farm tour", "Sunset dhow cruise", "Snorkel at Mnemba Atoll", "Wander Stone Town's historic alleys", "Kitesurfing at Paje Beach"],
    tips: ["Dress modestly in Stone Town out of respect for local culture.", "Carry cash in USD or Tanzanian shillings for small vendors.", "Use reef-safe sunscreen and stay hydrated in the heat."],
    lat: -6.1659,
    lng: 39.2026,
    popularity: 88
  }
];

function getAllDestinations() { return DESTINATIONS; }
function getDestinationById(id) { return DESTINATIONS.find(d => d.id === id); }
function getDestinationsByIds(ids) { return ids.map(id => getDestinationById(id)).filter(Boolean); }
function getFeaturedDestinations(count = 6) { return [...DESTINATIONS].sort((a, b) => b.popularity - a.popularity).slice(0, count); }
function getUniqueContinents() { return [...new Set(DESTINATIONS.map(d => d.continent))].sort(); }
function getUniqueCategories() { return [...new Set(DESTINATIONS.map(d => d.category))].sort(); }
