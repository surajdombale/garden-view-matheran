// All content for the Garden View Restaurant concept site lives here.
// Change this file (and the photos), not the component.
//
// STATUS: concept preview for the owner. Anything marked "CONFIRM" is not verified yet.
// Verified from public listings (Yappe) + the restaurant's own signboards:
//   name, pure veg, Kapadia Market / M.G. Road Matheran 410102, open daily 9 AM-11 PM, +91 96732 60806.
// Prices: copied from the menu card photo on Google Maps (may be outdated, CONFIRM with owner).

// Photo sets:
// 'placeholders' = neutral images committed to git (safe for a public repo).
// 'local'        = real photos in public/photos/ (gitignored, local pitch preview only).
// Defaults to placeholders so a pushed build never points at uncommitted photos.
// For a local preview with real photos, put NEXT_PUBLIC_PHOTO_SET=local in .env.local (gitignored).
export const PHOTO_SET = process.env.NEXT_PUBLIC_PHOTO_SET === 'local' ? 'local' : 'placeholders';

const ph = (name) => `/placeholders/${name}.svg`;
export const photoSets = {
  placeholders: {
    day: ph('facade'), night: ph('evening'), inside: ph('dining'), board: ph('signboard'),
    garden: ph('garden'), thali: ph('thali'), snacks: ph('snacks'), chai: ph('chai'), calligraphy: ph('calligraphy'),
  },
  local: {
    day: '/photos/day.jpg', night: '/photos/night.jpg', inside: '/photos/inside.jpg', board: '/photos/board.jpg',
    // No owner photos yet for these, so they stay placeholders even locally.
    garden: ph('garden'), thali: ph('thali'), snacks: ph('snacks'), chai: ph('chai'), calligraphy: ph('calligraphy'),
  },
};

export const site = {
  name: 'Garden View',
  fullName: 'Garden View Restaurant',
  kind: 'Pure Veg · Multi-Cuisine',
  place: 'Matheran',
  previewBanner: 'Concept preview · a website idea made for Garden View Restaurant to review. Not the official site yet.',

  phone: '+91 96732 60806',
  tel: '+919673260806',
  whatsapp: '919673260806',
  address: 'Kapadia Market, near N’lord’s Garden, M.G. Road, Matheran, Maharashtra 410102',
  landmarks: ['Kapadia Market', 'Near N’lord’s Garden', 'About 3 minutes’ walk from Matheran railway station'], // walk time: CONFIRM
  hours: 'Open daily, 9:00 AM – 11:00 PM',
  hoursShort: '9 AM – 11 PM',
  price: '₹200 – ₹400 per person', // CONFIRM
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Garden+View+Restaurant+Kapadia+Market+Matheran',
  mapEmbed: 'https://maps.google.com/maps?q=Garden%20View%20Restaurant%2C%20Kapadia%20Market%2C%20Matheran&z=16&output=embed',

  hero: {
    script: 'Welcome to',
    title: 'Pure Veg Dining Amidst the Greenery of Matheran',
    lead: 'Thalis, Punjabi, Chinese, chaat and hot chai under the trees, a short walk from the toy train station. Bring the whole family.',
  },

  info: [
    { label: 'Open daily', value: '9 AM – 11 PM' },
    { label: 'Per person', value: '₹200 – ₹400' },
    { label: 'From the station', value: '3 min walk' },
    { label: 'Food', value: '100% Pure Veg' },
  ],

  about: {
    script: 'Our garden',
    title: 'A green, breezy stop in the middle of Matheran',
    text: [
      'Garden View sits at Kapadia Market, next to N’lord’s Garden, under the big trees of Matheran. No cars, no horns: just fans turning slowly, the green fascia and lattice pillars you see from the road, and tables open to the garden.',
      'Walking up from the station, or back from the long walk to Panorama Point and the other viewpoints? Sit down, order a thali or a plate of hot bhajji, and stay as long as you like. Portions are made for sharing, and big families and tour groups are always welcome.',
    ],
  },

  // Highlights from the brief. CONFIRM Wi-Fi, card payments and the calligraphy stall with the owner.
  highlights: [
    { icon: 'leaf', title: '100% Pure Vegetarian', text: 'A pure veg kitchen. Jain and no onion-garlic food on request.' },
    { icon: 'tree', title: 'Garden & indoor seating', text: 'Open-air tables by the garden, or sit inside when the rain comes.' },
    { icon: 'family', title: 'Families & groups', text: 'Big tables for families, school trips and tour groups.' },
    { icon: 'pen', title: 'Live calligraphy', text: 'Get your name written in calligraphy while you wait.' },
    { icon: 'wifi', title: 'Free Wi-Fi', text: 'Share your Matheran photos over chai.' },
    { icon: 'card', title: 'UPI & cards', text: 'Pay by UPI, card or cash.' },
  ],

  calligraphy: {
    script: 'Calligraphy by Yogesh', // CONFIRM name and that it is part of / next to the restaurant
    title: 'Take home your name, written by hand',
    text: 'While your food is on the way, watch live calligraphy art and take home your name, or a loved one’s, written in beautiful hand-lettered script. A small Matheran souvenir made right in front of you.',
  },

  // Menu. `price` only where it appears on the menu card photo; otherwise no price is shown.
  // Items without a price come from the brief or the signboard: CONFIRM with the owner.
  menuCats: ['Thalis & Indian Mains', 'Snacks & Light Bites', 'Chinese & Continental', 'Beverages & Local Treats'],
  menu: [
    { cat: 0, name: 'Gujarati Thali', desc: 'From our signboard. Ask for today’s thali', tag: 'Thali' },
    { cat: 0, name: 'Maharashtrian Thali', desc: 'Bhaji, varan, chapati, rice, papad and something sweet', tag: 'Thali' }, // CONFIRM
    { cat: 0, name: 'Punjabi Thali', desc: 'Paneer, dal, roti, rice and raita', tag: 'Thali' }, // CONFIRM
    { cat: 0, name: 'Paneer Angara', desc: 'Smoky, spicy paneer gravy' }, // CONFIRM
    { cat: 0, name: 'Paneer Bhurji', desc: 'Scrambled paneer with onion, tomato and spices' }, // CONFIRM
    { cat: 0, name: 'Kaju Masala', desc: 'Cashews in a rich, mildly sweet gravy' }, // CONFIRM
    { cat: 0, name: 'Dal Tadka', desc: 'Yellow dal with a ghee-jeera tadka', price: 150 },
    { cat: 0, name: 'Butter Dal Fry', desc: 'Comforting and buttery', price: 140 },
    { cat: 0, name: 'Dal Khichdi', desc: 'Soft rice and dal, easy on the stomach', price: 150 },
    { cat: 0, name: 'Veg Biryani', desc: 'Fragrant basmati with vegetables', price: 180 },
    { cat: 0, name: 'Jeera Rice', desc: 'Basmati with cumin', price: 120 },
    { cat: 0, name: 'Paneer Paratha', desc: 'Stuffed tawa paratha', price: 180 },
    { cat: 0, name: 'Tandoori Roti', desc: 'Fresh from the tandoor' }, // CONFIRM (menu card shows tawa chapati ₹20, butter chapati ₹25)
    { cat: 0, name: 'Butter Chapati', desc: 'Soft, from the tawa', price: 25 },

    { cat: 1, name: 'Kanda Bhajji', desc: 'Crisp onion fritters, the Matheran monsoon favourite', tag: 'Monsoon' }, // CONFIRM
    { cat: 1, name: 'Masala Papad', desc: 'Topped with onion, tomato and chaat masala' }, // CONFIRM
    { cat: 1, name: 'Grilled Sandwich', desc: 'Veg and cheese, with green chutney' },
    { cat: 1, name: 'Pav Bhaji', desc: 'Buttery bhaji, toasted pav, onion and lemon' },
    { cat: 1, name: 'Chaat', desc: 'Pani puri, bhel and sev puri' },
    { cat: 1, name: 'South Indian Breakfast', desc: 'Idli, dosa and uttapam with sambar and chutney' }, // CONFIRM
    { cat: 1, name: 'Burger & Pizza', desc: 'For the kids (and the grown-ups)' },

    { cat: 2, name: 'Veg Manchurian (Dry)', desc: 'The all-time Indo-Chinese favourite', price: 150 },
    { cat: 2, name: 'Paneer Chilly', desc: 'Paneer tossed with peppers and chilli', price: 240 },
    { cat: 2, name: 'Veg Crispy', desc: 'Crunchy vegetables in a sticky sauce', price: 230 },
    { cat: 2, name: 'Manchow Soup', desc: 'Hot and peppery, with crispy noodles', price: 100 },
    { cat: 2, name: 'Hakka Noodles', desc: 'Wok-tossed with vegetables', price: 160 },
    { cat: 2, name: 'Veg Fried Rice', desc: 'Wok-fried rice with vegetables' }, // CONFIRM price
    { cat: 2, name: 'Veg American Chopsuey', desc: 'Crispy noodles, sweet and sour sauce', price: 170 },
    { cat: 2, name: 'Continental Grills & Pasta', desc: 'Grilled veggies and pasta in white or red sauce' }, // CONFIRM

    { cat: 3, name: 'Masala Chai', desc: 'With ginger and elaichi, made fresh' }, // CONFIRM
    { cat: 3, name: 'Filter Coffee', desc: 'Strong and frothy' }, // CONFIRM
    { cat: 3, name: 'Matheran Chikki', desc: 'Jaggery and nut chikki, the local sweet to take home', tag: 'Local' }, // CONFIRM
  ],
  // Full menu for the table-QR page (/menu/). Priced items are copied from the menu card photo
  // (may be outdated: owner must confirm before cards go on tables). Items without a price come
  // from the signboard or the brief (CONFIRM) and show "Ask".
  fullMenu: [
    { id: 'thali', cat: 'Thalis', items: [['Gujarati Thali'], ['Maharashtrian Thali'], ['Punjabi Thali']] },
    { id: 'roti', cat: 'Roti & Paratha', items: [
      ['Tawa Chapati', 20], ['Butter Chapati', 25], ['Tawa Paratha', 25], ['Butter Paratha (Tawa)', 35],
      ['Alu Paratha', 120], ['Gobi Paratha', 120], ['Alu Gobi Paratha', 140], ['Palak Paratha', 120],
      ['Mix Veg Stuff Paratha', 150], ['Paneer Paratha', 180], ['Cheese Paratha', 200],
    ] },
    { id: 'dal', cat: 'Dal Ke Rang', items: [
      ['Plain Dal', 120], ['Butter Dal Fry', 140], ['Dal Hyderabadi', 150], ['Dal Tadka', 150],
      ['Dal Kolhapuri', 150], ['Dal Banjara', 150], ['Dal Bukhara', 150],
    ] },
    { id: 'punjabi', cat: 'Punjabi Specials', items: [['Paneer Angara'], ['Paneer Bhurji'], ['Kaju Masala'], ['Tandoori Roti']] },
    { id: 'rice', cat: 'Rice & Biryani', items: [
      ['Steam Rice', 100], ['Jeera Rice', 120], ['Lemon Rice', 140], ['Tomato Rice', 150], ['Veg Pulav', 150],
      ['Veg Biryani', 180], ['Shahi Pulav', 180], ['Dum Biryani', 220], ['Peas Kaju Pulav', 200], ['Tawa Pulav', 170],
      ['Paneer Pulav', 200], ['Cheese Pulav', 260], ['Dal Khichdi', 150], ['Dal Khichdi Tadka', 160],
    ] },
    { id: 'soup', cat: 'Soups', items: [
      ['Tomato Soup', 100], ['Sweet Corn Soup', 100], ['Manchow Soup', 100], ['Hot & Sour Soup', 100],
      ['Veg Noodles Soup', 100], ['Veg Royal Soup', 100], ['Veg Sweet & Sour Soup', 100], ['Veg Clear Soup', 90],
    ] },
    { id: 'starters', cat: 'Chinese Starters', items: [
      ['Veg Manchurian (Dry)', 150], ['Veg Manchurian (Gravy)', 170], ['Veg Schezwan', 150], ['Veg Crispy', 230],
      ['Veg Hong Kong', 150], ['Veg Ginger', 150], ['Veg Garlic', 170], ['Veg Chilli', 150], ['Veg Singapore', 170],
      ['Mushroom Chilly', 220], ['Mushroom Schezwan', 220], ['Veg Lollypop', 200], ['Paneer Manchurian', 240],
      ['Paneer Chilly', 240], ['Paneer Schezwan', 240], ['Paneer Crispy', 250], ['Paneer 65', 240],
      ['Soyabean Chilly', 200], ['Manchurian Schezwan', 200], ['Gobi Manchurian', 180],
    ] },
    { id: 'noodles', cat: 'Noodles, Rice & Chopsuey', items: [
      ['Veg American Chopsuey', 170], ['Chinese Chopsuey', 160], ['Hakka Noodles', 160], ['Veg Fried Rice'],
    ] },
    { id: 'snacks', cat: 'Snacks & Fast Food', items: [
      ['Pav Bhaji'], ['Chaat'], ['Grilled Sandwich'], ['Burger'], ['Pizza'], ['Kanda Bhajji'], ['Masala Papad'], ['South Indian Breakfast'],
    ] },
    { id: 'drinks', cat: 'Beverages & Sweets', items: [['Masala Chai'], ['Filter Coffee'], ['Matheran Chikki']] },
  ],

  menuNote: 'Jain and no onion-garlic requests are welcome. Ask our staff for the full menu card. Prices may change.',

  // Gallery. `photo` is a key from photoSets.
  gallery: [
    { photo: 'day', caption: 'Our green front on M.G. Road', wide: true },
    { photo: 'night', caption: 'Lit up in the evening', tall: true },
    { photo: 'inside', caption: 'Indoor seating' },
    { photo: 'board', caption: 'Punjabi, Chinese, Gujarati thali & more', tall: true },
    { photo: 'garden', caption: 'Garden seating' },
    { photo: 'thali', caption: 'Thali time' },
    { photo: 'snacks', caption: 'Hot bhajji in the rain' },
    { photo: 'chai', caption: 'Chai break' },
  ],

  // Short summaries of Google reviews supplied by the user on 2026-12-10 (not quoted word for word).
  // Named entries = individual reviewers; "Guest note" entries = themes from several reviews (no stars, no name).
  // Before going live: check each one still matches the Google Maps listing.
  reviews: {
    script: 'Kind words',
    title: 'What guests say',
    intro: 'Short summaries of reviews guests have left on Google. Read them in full on Google Maps.',
    items: [
      { name: 'Jyotsna Mhatre', tag: 'Dinner', stars: 5, text: 'Visited twice and found the food delicious and super tasty.' },
      { name: 'Anand Rajput', tag: 'Family dining', stars: 5, text: 'Surprised by the great vegetarian variety across Chinese, Punjabi, South Indian and Italian dishes. A great spot for family meals with friendly staff.' },
      { name: 'Manali Mhatre', tag: 'Dining with friends', stars: 5, text: 'Enjoyed the ambiance and food with friends, and loved the calligraphy work done by artists.' },
      { note: 'Pure veg & value', tag: 'Lunch / snacks', text: 'Guests appreciate the wide pure-veg selection, including paneer gravies, dal tadka and masala papad, at fair prices.' },
      { note: 'Garden setting', tag: 'Dine-in', text: 'Visitors like the relaxed garden-side feel near N’lord’s Garden, and suggest coming a little before or after the peak lunch rush.' },
    ],
  },

  inquiry: {
    script: 'Plan your visit',
    title: 'Book a table or a group meal',
    text: 'Coming with family, friends or a tour group? Tell us when, and we’ll keep a table ready. For big groups, we can prepare thalis in advance.',
    slots: ['Breakfast', 'Lunch', 'Evening Snacks', 'Dinner'],
    guests: ['1–2', '3–4', '5–8', '9–15', '16–30', '30+'],
    seating: ['Garden / Outdoor', 'Indoor', 'No preference'],
    quick: ['Jain food', 'No onion-garlic', 'Group thali pre-order', 'Live calligraphy', 'Birthday / celebration', 'High chair for a child'],
  },
};
