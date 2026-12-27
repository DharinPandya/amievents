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

    // Your Google review link. Easiest: you can also change it any time in the admin page (section 5).
    // Leave '' to use a Google search for your reviews until you have the real link.
    GOOGLE_REVIEW: '',

    // Pictures that fade in turn on the first page (first one shows first).
    HERO_IMAGES: ['images/hero.jpg', 'images/p7.jpg', 'images/p8.jpg', 'images/p3.jpg'],

    // The sliding "What We're Known For" cards. Edit the words or pictures here.
    KNOWN_FOR: [
      { title: 'Mandap & Stage Design', text: 'Grand mandaps and stages designed around your theme, your family traditions and your venue.', img: 'images/p8.jpg' },
      { title: 'Couple Entries & Sparkle', text: 'Bridal and groom entries with cold pyro, flowers and music that make the first moment unforgettable.', img: 'images/p7.jpg' },
      { title: 'Haldi, Mehndi & Sangeet', text: 'Colourful, flower-filled setups for every pre-wedding function, all planned by one team.', img: 'images/p5.jpg' },
      { title: 'Rituals Done Right', text: 'We coordinate every ritual and priest arrangement so the ceremonies run smoothly and respectfully.', img: 'images/p9.jpg' },
      { title: 'Every Celebration, One Team', text: 'Weddings, receptions, family functions, cultural, corporate and reunion events across Ahmedabad.', img: 'images/p10.jpg' }
    ],

    RATING: { score: '4.9', count: '91', where: 'Justdial' },

    // Categories. "cover" is the default cover picture; the admin page can replace it any time.
    // Names must match the category names in the admin page.
    // Shown in the 'Beyond weddings' section instead of the services strip (names must match the admin page).
    OTHER_DAYS: ['Corporate Events', 'Birthdays', 'Anniversaries', 'Carnivals'],
    TICKER: ['Weddings', 'Haldi', 'Mehndi', 'Sangeet Sandhya', 'Receptions', 'Engagements', 'Birthdays', 'Anniversaries', 'Corporate Events', 'Reunions', 'Cultural Events'],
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
        name: 'Birthdays',
        desc: 'Candles, balloons and a celebration made just for them, for every age and every theme.',
        features: ['Theme Decoration', 'Balloon & Backdrop Design', 'Games & Entertainment']
      },
      {
        name: 'Anniversaries',
        desc: 'From an intimate dinner to a full family party, set up beautifully for the two of you.',
        features: ['Stage & Backdrop', 'Flowers & Lighting', 'Cake & Entry Moments']
      },
      {
        name: 'Carnivals',
        desc: 'Stalls, games and food counters set up for lively crowds and happy families.',
        features: ['Stall Setup', 'Games & Activities', 'Food Counters']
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
