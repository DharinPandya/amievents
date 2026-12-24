// ====== SITE CONTENT: edit text, phone numbers and categories here ======
(function () {
  const norm = (n) => String(n || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();

  const C = {
    NAME: 'Ami Events',
    TOPLINE: 'Creating Magical Moments Since 2010',
    SINCE: 2010,
    EVENTS_COUNT: '5000+',

    // Calls go to the first number. WhatsApp uses its own number.
    PHONES: [
      { display: '+91 8200315476', tel: '+918200315476' },
      { display: '+91 8200315476', tel: '+918200315476' }
    ],
    WHATSAPP: '918200315476', // country code + number, no + or spaces
    EMAIL: 'amievents2131@gmail.com',
    ADDRESS_LINES: ['20, Suramya Gold, Nr. Sola Bhagwat Main Gate', 'Sola Road, Ahmedabad, Gujarat, India - 380060'],
    // Optional: paste your Google Maps share link here (Google Maps > Share > Copy link). Leave '' to search by address.
    MAPS_LINK: '',
    MAP_QUERY: '20, Suramya Gold, Near Sola Bhagwat, S.G. Highway, Sola Road, Ahmedabad 380060',
    HOURS: ['Mon - Sat: 10:00 AM - 8:00 PM', 'Sunday: 10:00 AM - 6:00 PM'],

    INSTAGRAM: 'https://www.instagram.com/amievents.india/',
    FACEBOOK: 'https://www.facebook.com/amievents.india/',
    YOUTUBE: 'https://www.youtube.com/@amievents4892',

    RATING: { score: '4.9', count: '91', where: 'Justdial' },

    // Categories. "cover" is the default cover picture; the admin page can replace it any time.
    // Names must match the category names in the admin page.
    CATALOG: [
      {
        name: 'Traditional Weddings', cover: 'images/p8.jpg',
        desc: 'Complete wedding planning with traditional rituals, mandap decoration, and cultural ceremonies.',
        features: ['Mandap & Stage Design', 'Traditional Catering', 'Ritual Coordination'],
        children: [
          { name: 'Haldi Ceremony', cover: 'images/p5.jpg', price: '₹25,000 - ₹1,00,000',
            desc: 'Bright, floral haldi setups with a lovely entry for the family.',
            features: ['Venue Decoration', 'Entry', 'Real Flowers Decoration'] },
          { name: 'Mehndi Ceremony', cover: 'images/hero.jpg', price: '₹25,000 - ₹1,00,000',
            desc: 'Festive mehndi celebrations with live artists and traditional flowers.',
            features: ['Complete Mandap Design', 'Live Mehndi Artists', 'Traditional Flowers Decoration'] },
          { name: 'Sangeet Sandhya', cover: 'images/p4.jpg', price: '₹25,000 - ₹5,00,000',
            desc: 'Music, dance and a grand stage for the biggest night of fun.',
            features: ['Custom Mandap & Stage Design', 'Anchor and DJ', 'Full Event Coverage', 'Traditional Dance Performances'] }
        ]
      },
      {
        name: 'Reception', cover: 'images/p7.jpg',
        desc: 'Grand reception stages, couple entries and lighting for the couple\'s big evening.',
        features: ['Stage & Backdrop Design', 'Grand Couple Entry', 'Lighting & Special Effects']
      },
      {
        name: 'Family Functions', cover: 'images/p9.jpg',
        desc: 'Celebrating life\'s precious moments with authentic Indian traditions and modern elegance.',
        features: ['Engagement Parties', 'Baby Showers', 'Anniversary Celebrations']
      },
      {
        name: 'Cultural Events', cover: 'images/p10.jpg',
        desc: 'Festivals and cultural celebrations that bring communities together in joy and tradition.',
        features: ['Diwali Celebrations', 'Navratri Events', 'Cultural Programs', 'Community Gatherings']
      },
      {
        name: 'Corporate Events', cover: 'images/p11.jpg',
        desc: 'Professional events with a touch of Indian culture for businesses and organizations.',
        features: ['Launch Events', 'Awards Ceremonies', 'Cultural Programs', 'Team Celebrations']
      },
      {
        name: 'Reunion Events', cover: 'images/p3.jpg',
        desc: 'Family, school and friends reunions with warm setups, great food and a day to remember.',
        features: ['Family Reunions', 'School & College Reunions', 'Theme & Venue Decoration', 'Entertainment & Games']
      }
    ]
  };

  C.norm = norm;
  C.byKey = {};
  (function walk(list) {
    list.forEach((c) => { C.byKey[norm(c.name)] = c; if (c.children) walk(c.children); });
  })(C.CATALOG);
  C.metaFor = (name) => C.byKey[norm(name)] || null;

  window.CONTENT = C;
})();
