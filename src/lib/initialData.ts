import { DatabaseSchema } from '@/types';

export const initialData: DatabaseSchema = {
  businessInfo: {
    name: 'Kamalapriya Catering',
    brandName: 'KR Catering',
    contactName: 'Raja',
    tagline: "We don't just serve food; we make your celebrations more memorable!",
    phone: '6374781841',
    whatsapp: '6374781841',
    address: 'No. 7, Kamarajar Street, Kathirkamam, Puducherry – 605009.',
    landmark: 'Next to Daily Needs.',
    email: 'kamalapriyacatering@gmail.com',
    heroHeadline: 'Artisanal South Indian Catering for Life’s Grandest Milestones',
    heroSubheadline:
      'Authentic South Indian banana leaf wedding feasts, live reception food counters, vegetarian meals, and traditional non-veg banquets prepared fresh for all events in Puducherry.',
    heroVideoUrl: '/videos/kp-catering-video-6.mp4',
    logoUrl: '/images/kr-logo-transparent.png',
    ownerImageUrl: '/images/Owner.jpeg',
    aboutPrimaryImage: '/images/banana-leaf-feast.jpg',
    aboutSecondaryImage: '/images/tiffin-reception.jpg',
    aboutStory:
      'Rooted in the cultural tapestry of Puducherry, Kamalapriya Catering (KR Catering) is synonymous with culinary distinction and uncompromising authenticity. Founded on the timeless principles of hospitality—where every guest is revered as divine—we transform family celebrations, wedding muhurthams, and corporate occasions into treasured memories.\n\nOur culinary masters handcraft every delicacy using pure cold-pressed oils, freshly ground aromatic spices, and farm-fresh produce sourced daily. Whether it is an opulent 28-course wedding feast served on tender plantain leaves or an exquisite live-counter reception buffet, KR Catering delivers unforgettable taste, immaculate hygiene, and warm, attentive service.',
    aboutHighlights: [
      'Authentic South Indian Heritage with Puducherry Coastal Accents',
      'Dedicated Pure Vegetarian & Separate Non-Vegetarian Culinary Teams',
      'Traditional Brass & Eco-Friendly Fresh Banana Leaf Service',
      'Customized Menus Scaled for 50 to 5,000+ Guests',
      'Uncompromising Purity: No Artificial Flavors or Preservatives'
    ],
    socialLinks: {},
    stats: [
      {
        value: '15+',
        label: 'Years of Culinary Artistry',
        description: 'Serving Puducherry & Tamil Nadu families'
      },
      {
        value: '1,200+',
        label: 'Grand Celebrations',
        description: 'Weddings, engagements & milestones catered'
      },
      {
        value: '100%',
        label: 'Fresh Daily Preparation',
        description: 'Zero artificial preservatives or MSG'
      },
      {
        value: '50 - 5000',
        label: 'Guest Capacity',
        description: 'Intimate gatherings to royal weddings'
      }
    ]
  },
  services: [
    {
      id: 'srv-wedding',
      title: 'Wedding Catering',
      slug: 'wedding-catering',
      order: 1,
      badge: 'Signature Specialty',
      description:
        'Opulent muhurtham banana leaf feasts and grand reception banquets orchestrated with royal South Indian elegance.',
      longDescription:
        'Your wedding day is an auspicious once-in-a-lifetime journey. At Kamalapriya Catering, we orchestrate royal culinary experiences that honor tradition while delighting modern palates. From early morning breakfast with melt-in-mouth ghee idlis and filter coffee, to the monumental 28-item traditional banana leaf muhurtham lunch, through to the glamorous evening reception buffet with live chat and dessert stations—every course is a masterpiece.',
      image: '/images/banana-leaf-feast.jpg',
      guestCapacity: '200 to 5,000+ Guests',
      features: [
        'Auspicious Muhurtham traditional plantain leaf lunch (24+ items)',
        'Gourmet reception buffet with live dosai, appam & tandoori stations',
        'Traditional brass/silver service & courteous uniformed staff',
        'Traditional Puducherry seer thattu & sweet gifting arrangements',
        'Complete dining hall setup, water counters & cleanup supervision'
      ],
      sampleMenu: [
        {
          category: 'Auspicious Muhurtham Feast',
          items: [
            'Badam Halwa & Gulab Jamun',
            'Hot Medu Vada with Sambar & 3 Chutneys',
            'Steamed Ponni White Rice & Ghee',
            'Authentic Drumstick Brinjal Sambar',
            'Puducherry Poondu Milagu Rasam',
            'Vazhaipoo Poriyal & Urulai Roast',
            'Aviyal & Mor Kuzhambu',
            'Crispy Appalam, Lemon Pickle & Salt',
            'Creamy Semiya Payasam & Sweet Pachadi',
            'Fresh Set Curd & Seasoned Moru'
          ]
        },
        {
          category: 'Reception Live Counters',
          items: [
            'Live Appam with Coconut Milk & Veg Kurma',
            'Hot Madurai Kari / Paneer Dosai Counter',
            'Paneer Tikka & Crispy Corn Chaat',
            'Kaju Pulao with Dal Makhani',
            'Elaneer (Tender Coconut) Payasam'
          ]
        }
      ]
    },
    {
      id: 'srv-birthday',
      title: 'Birthday Parties',
      slug: 'birthday-parties',
      order: 2,
      badge: 'Vibrant & Modern',
      description:
        'Fun-filled, flavor-packed celebration menus with interactive live food stations, kid favorites, and dessert spreads.',
      longDescription:
        'Make birthdays unforgettable with playful, mouthwatering menus designed for all age groups. KR Catering brings excitement with live pasta bars, sizzler counters, chocolate fountains, artisanal chaats, and savory South Indian favorites that keep both children and adults celebrating with joy.',
      image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=80',
      guestCapacity: '50 to 500+ Guests',
      features: [
        'Kid-friendly customized menu packages',
        'Interactive live chaat, pasta & roll stations',
        'Signature mocktail & fruit crush welcome counter',
        'Artisanal dessert & ice cream sundae bars',
        'Hygienic, spill-free service and dedicated party staff'
      ],
      sampleMenu: [
        {
          category: 'Welcome & Starters',
          items: [
            'Blue Lagoon & Mango Delight Mocktails',
            'Crispy Baby Corn Pepper Fry',
            'Paneer 65 & Veg Spring Rolls',
            'Mini Cheese Balls with Dip'
          ]
        },
        {
          category: 'Main Course & Live Counters',
          items: [
            'Live Pav Bhaji & Pani Puri Counter',
            'Creamy White Sauce Penne Pasta',
            'Mini Butter Naan with Paneer Butter Masala',
            'Fragrant Veg Dum Biryani with Onion Raitha',
            'Hot Jalebi with Vanilla Bean Ice Cream'
          ]
        }
      ]
    },
    {
      id: 'srv-engagement',
      title: 'Engagement Functions',
      slug: 'engagement-functions',
      order: 3,
      badge: 'Elegance & Warmth',
      description:
        'Graceful, sophisticated dining arrangements with royal welcome refreshments and celebratory feast courses.',
      longDescription:
        'An engagement marks the union of two families. Kamalapriya Catering provides an atmosphere of sheer elegance, starting with aromatic welcome sherbets, moving into exquisite South Indian tiffin spreads or curated royal lunch spreads that leave both families thoroughly impressed.',
      image: '/images/tiffin-reception.jpg',
      guestCapacity: '100 to 1,000+ Guests',
      features: [
        'Welcome fruit punch & tender coconut sherbet',
        'Traditional South Indian tiffin with 4 varieties of fresh chutneys',
        'Artisanal sweet gift box preparation for in-laws and guests',
        'Silver/brass chafing display with floral accents',
        'Professional table stewards for senior family members'
      ],
      sampleMenu: [
        {
          category: 'Welcome & Tiffin Treats',
          items: [
            'Rose Milk & Nannari Sarbath',
            'Melt-in-Mouth Ghee Podi Idli',
            'Crispy Mysore Bonda with Coconut Chutney',
            'Hot Chilly Parotta / Flaky Chapathi Kurma',
            'Kasi Halwa with Roasted Cashews'
          ]
        },
        {
          category: 'Main Spread',
          items: [
            'Hyderabadi Veg Dum Biryani',
            'Mirchi Ka Salan & Onion Pachadi',
            'Puducherry Bagara Rice & Dal Tadka',
            'Dry Fruit Rasmalai & Filter Coffee'
          ]
        }
      ]
    },
    {
      id: 'srv-corporate',
      title: 'Corporate Catering',
      slug: 'corporate-catering',
      order: 4,
      badge: 'Punctual & Executive',
      description:
        'Punctual, hygienic executive meal trays, conference buffets, and high-tea counters for prestigious organizations.',
      longDescription:
        'KR Catering understands that corporate events demand surgical punctuality, pristine hygiene, and nutritious, balanced menus. From executive board-room boxed lunches to 1,000-person annual corporate summits in Puducherry, our seamless logistics and refined presentation reflect your brand’s prestige.',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80',
      guestCapacity: '50 to 2,000+ Guests',
      features: [
        'Customized executive box meals & buffet stations',
        'Continuous high-tea, filter coffee & artisanal savory snacks',
        'Dietary options: low-oil, Jain, vegan & gluten-conscious menus',
        'Eco-friendly biodegradable packaging or fine porcelain service',
        'Strict corporate billing, GST compliance & punctual timeline execution'
      ],
      sampleMenu: [
        {
          category: 'Executive Conference Buffet',
          items: [
            'Spiced Buttermilk & Fresh Green Salad',
            'Methi Chaman Paneer & Dal Makhani',
            'Phulkas & Jeera Rice with Brown Onions',
            'Roasted Papad & Mixed Vegetable Raita',
            'Angoori Gulab Jamun & Cut Fresh Fruit Platter',
            'South Indian Kumbakonam Degree Filter Coffee'
          ]
        }
      ]
    },
    {
      id: 'srv-housewarming',
      title: 'Housewarming Functions',
      slug: 'housewarming-functions',
      order: 5,
      badge: 'Traditional & Sacred',
      description:
        'Sanctified Grihapravesam dawn milk boiling prasadam, divine temple-style breakfasts, and auspicious festive lunch spreads.',
      longDescription:
        'Entering a new home is one of life’s most auspicious ceremonies. Kamalapriya Catering honors the sacred sanctity of Grihapravesam rituals. We arrive at the crack of dawn to support your milk-boiling ceremony with fresh cow milk and pure prasadam, followed by an uplifting traditional breakfast and a celebratory feast for blessed beginnings.',
      image: '/images/festive-gulab-jamun.jpg',
      guestCapacity: '75 to 800+ Guests',
      features: [
        'Early morning dawn setup (from 4:00 AM) for Paal Kaachuthal',
        'Sacred temple-style Sakkarai Pongal & Ven Pongal prasadam',
        'Banana leaf traditional breakfast with filter coffee',
        'Grand auspicious festive lunch with payasam and vadai',
        'Custom sweet distribution boxes for visiting well-wishers'
      ],
      sampleMenu: [
        {
          category: 'Auspicious Dawn Prasadam & Breakfast',
          items: [
            'Fresh Hot Cow Milk & Sugar Candy (Kalkandu)',
            'Ghee-Dripping Sakkarai Pongal with Dry Fruits',
            'Piping Hot Ven Pongal with Gothsu & Chutney',
            'Crisp Medu Vada with Green Coconut Chutney',
            'Authentic Kumbakonam Filter Coffee'
          ]
        },
        {
          category: 'Grihapravesam Lunch',
          items: [
            'Mysore Pak & Mini Jamun',
            'Paruppu & Pure Desi Ghee',
            'Kathirikai Murungakkai Sambar',
            'Tomato Rasam & Cabbage Kootu',
            'Urulai Podimas & Senai Varuval',
            'Paal Payasam & Appalam'
          ]
        }
      ]
    }
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Grand South Indian Wedding Banana Leaf Feast',
      category: 'Traditional South Indian Food',
      image: '/images/banana-leaf-feast.jpg',
      caption: 'Real KR Catering wedding muhurtham meal served on fresh plantain leaf with 15+ delicacies in Puducherry.',
      isFeatured: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'gal-2',
      title: 'Authentic Reception Tiffin & Chutney Spread',
      category: 'Wedding Catering',
      image: '/images/tiffin-reception.jpg',
      caption: 'Hot idlis, chapathi kurma, fragrant pulao and fresh coconut & tomato chutneys prepared fresh by KR Catering.',
      isFeatured: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'gal-3',
      title: 'Handcrafted Festive Gulab Jamun Platter',
      category: 'Vegetarian Food',
      image: '/images/festive-gulab-jamun.jpg',
      caption: 'Golden, cardamom-scented festive gulab jamuns served in individual decorative cups by our master confectioners.',
      isFeatured: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'gal-4',
      title: 'Royal Biryani & Chettinad Non-Veg Banquet',
      category: 'Non-Vegetarian Food',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=1200&q=80',
      caption: 'Fragrant Dum Biryani cooked with traditional seeraga samba rice, tender meat, and Puducherry spices.',
      isFeatured: true,
      createdAt: '2026-11-19'
    },
    {
      id: 'gal-5',
      title: 'Auspicious South Indian Seer & Sweet Presentation',
      category: 'Engagement Functions',
      image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1200&q=80',
      caption: 'Artisanal traditional sweets and savories arranged for engagement seer thattu ceremonies.',
      isFeatured: false,
      createdAt: '2026-11-18'
    },
    {
      id: 'gal-6',
      title: 'Live Dosa & Appam Station at Celebration',
      category: 'Birthday Events',
      image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1200&q=80',
      caption: 'Crisp golden dosas and fluffy appams flipped live by our skilled chefs with custom toppings.',
      isFeatured: true,
      createdAt: '2026-11-18'
    },
    {
      id: 'gal-7',
      title: 'Corporate Executive High-Tea Buffet',
      category: 'Corporate Events',
      image: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80',
      caption: 'Pristine chafing counters, savory hors d’oeuvres, and steaming coffee for executive conclaves.',
      isFeatured: false,
      createdAt: '2026-11-17'
    },
    {
      id: 'gal-8',
      title: 'Royal Wedding Dining Hall & Table Setup',
      category: 'Food Arrangements and Decorations',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
      caption: 'Immaculate floral arrangements, traditional brass urulis, and banquet presentation for 1,000 guests.',
      isFeatured: true,
      createdAt: '2026-11-16'
    },
    {
      id: 'gal-9',
      title: 'Traditional Temple Style Sakkarai Pongal',
      category: 'Traditional South Indian Food',
      image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1200&q=80',
      caption: 'Jaggery, pure cow ghee, cashew, and cardamom simmered to perfection in bronze urulis.',
      isFeatured: false,
      createdAt: '2026-11-15'
    },
    {
      id: 'gal-10',
      title: 'Puducherry Fresh Coastal Prawn Pepper Fry',
      category: 'Non-Vegetarian Food',
      image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=1200&q=80',
      caption: 'Coastal catch tossed in crushed black pepper, curry leaves, and shallots.',
      isFeatured: false,
      createdAt: '2026-11-14'
    }
  ],
  videos: [
    {
      id: 'vid-1',
      title: 'Live Kitchen Prep & Fresh Curry Mastery',
      description: 'Behind-the-scenes view of our culinary masters preparing authentic gravies and delicacies for a grand wedding.',
      category: 'Kitchen In Action',
      videoUrl: '/videos/kp-catering-video-1.mp4',
      isLocal: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'vid-2',
      title: 'Puducherry Wedding Banquet Hall Setup',
      description: 'Full inspection of the dining layout, hygienic hot-box chafing tables, and beverage counters before guest arrival.',
      category: 'Banquet Display',
      videoUrl: '/videos/kp-catering-video-2.mp4',
      isLocal: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'vid-3',
      title: 'Grand Muhurtham Feast Serving In Action',
      description: 'Our attentive uniformed team serving hot rice, ghee, and traditional curries onto fresh banana leaves.',
      category: 'Wedding Catering',
      videoUrl: '/videos/kp-catering-video-3.mp4',
      isLocal: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'vid-4',
      title: 'Guest Hospitality & Dining Hall Service',
      description: 'Capturing the smiles and joyful dining experience of guests enjoying KR Catering’s traditional feast.',
      category: 'Hospitality',
      videoUrl: '/videos/kp-catering-video-4.mp4',
      isLocal: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'vid-5',
      title: 'Royal Reception Dinner Live Counters',
      description: 'Live dosa counters, tiffin delicacies, and dessert serving during an evening wedding reception in Puducherry.',
      category: 'Reception Catering',
      videoUrl: '/videos/kp-catering-video-5.mp4',
      isLocal: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'vid-6',
      title: 'Traditional Banana Leaf Full Meal Service',
      description: 'Seamless coordination serving over 500 seated guests with piping hot sambar, rasam, and payasam.',
      category: 'Traditional Feast',
      videoUrl: '/videos/kp-catering-video-6.mp4',
      isLocal: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'vid-7',
      title: 'Master Chefs Cooking for 1000+ Guests',
      description: 'Huge brass cauldrons in action with pure ghee and freshly ground spices for an auspicious celebration.',
      category: 'Culinary Craftsmanship',
      videoUrl: '/videos/kp-catering-video-7.mp4',
      isLocal: true,
      createdAt: '2026-11-20'
    },
    {
      id: 'vid-8',
      title: 'Grand Celebration Banquet Highlight',
      description: 'Complete catering showcase highlighting KR Catering’s meticulous attention to taste, hygiene, and presentation.',
      category: 'Signature Events',
      videoUrl: '/videos/kp-catering-video-8.mp4',
      isLocal: true,
      createdAt: '2026-11-20'
    }
  ],
  enquiries: [
    {
      id: 'enq-101',
      name: 'Venkatesan Sundaram',
      phone: '9840123456',
      email: 'venkat.sundaram@gmail.com',
      eventType: 'Wedding Catering',
      eventDate: '2026-12-15',
      guestsCount: 850,
      message: 'Need full Muhurtham banana leaf lunch (28 items) and evening reception buffet in Puducherry hall.',
      status: 'confirmed',
      createdAt: '2026-11-18T10:30:00Z',
      adminNotes: 'Advance meeting scheduled at Kathirkamam office. Sample menu approved.'
    },
    {
      id: 'enq-102',
      name: 'Dr. Priya Murugan',
      phone: '9443678901',
      email: 'priyamurugan@health.in',
      eventType: 'Housewarming Functions',
      eventDate: '2026-12-04',
      guestsCount: 150,
      message: 'Grihapravesam auspicious early dawn milk boiling prasadam at 5 AM, followed by banana leaf breakfast for 150 guests.',
      status: 'contacted',
      createdAt: '2026-11-19T14:15:00Z',
      adminNotes: 'Quotation sent on WhatsApp for morning breakfast + milk boiling setup.'
    },
    {
      id: 'enq-103',
      name: 'Karthik Subramanian',
      phone: '9789012345',
      email: 'karthik.subra@outlook.com',
      eventType: 'Birthday Parties',
      eventDate: '2026-11-29',
      guestsCount: 120,
      message: '1st birthday celebration for our daughter. Require live chaat counter, pasta station, veg biryani, and chocolate fountain.',
      status: 'new',
      createdAt: '2026-11-20T08:45:00Z',
      adminNotes: 'New enquiry received today. Need to follow up by evening.'
    }
  ]
};
