import React, { useState, useEffect } from 'react';
import { WiDaySunny, WiRain, WiCloudy, WiSnow, WiThunderstorm, WiFog } from 'react-icons/wi';
import './App.css';

const interestOptions = [
    'Adventure', 'Beaches', 'Cultural', 'Food', 'History', 
    'Nature', 'Nightlife', 'Shopping', 'Relaxation', 'Sports'
  ];

  const popularDestinations = [
    'Paris, France', 'Tokyo, Japan', 'New York, USA', 
    'Rome, Italy', 'Bali, Indonesia', 'London, UK',
    'Sydney, Australia', 'Barcelona, Spain', 'Dubai, UAE'
  ];

  const destinationDatabase = {
    'Paris, France': ['Cultural', 'Food', 'History', 'Shopping'],
    'Tokyo, Japan': ['Cultural', 'Food', 'Shopping', 'Nightlife'],
    'New York, USA': ['Cultural', 'Food', 'Shopping', 'Nightlife'],
    'Rome, Italy': ['Cultural', 'Food', 'History'],
    'Bali, Indonesia': ['Beaches', 'Nature', 'Relaxation', 'Adventure'],
    'London, UK': ['Cultural', 'History', 'Shopping'],
    'Sydney, Australia': ['Beaches', 'Nature', 'Sports'],
    'Barcelona, Spain': ['Cultural', 'Beaches', 'Food', 'Nightlife'],
    'Dubai, UAE': ['Shopping', 'Adventure', 'Cultural'],
    'Kyoto, Japan': ['Cultural', 'History', 'Nature'],
    'Rio de Janeiro, Brazil': ['Beaches', 'Adventure', 'Nightlife'],
    'Cape Town, South Africa': ['Nature', 'Adventure', 'Beaches'],
    'Amsterdam, Netherlands': ['Cultural', 'History', 'Food'],
    'Santorini, Greece': ['Beaches', 'Relaxation', 'Nature'],
    'Machu Picchu, Peru': ['Adventure', 'History', 'Nature']
  };

  // Activity database remains the same as before
  const activityDatabase = {
    // Adventure activities
    Adventure: {
      morning: [
        'Whitewater rafting excursion',
        'Zip-lining through the forest',
        'Rock climbing session with local guides',
        'ATV or off-road adventure',
        'Paragliding or hang gliding experience'
      ],
      afternoon: [
        'Jungle trek with wildlife spotting',
        'Canyoning or waterfall rappelling',
        'Mountain biking tour',
        'Scuba diving or snorkeling adventure',
        'Kayaking or paddleboarding expedition'
      ],
      evening: [
        'Sunset hiking to a scenic viewpoint',
        'Night safari or wildlife tour',
        'Campfire gathering with local adventurers',
        'Stargazing in remote location',
        'Adventure documentary screening with fellow travelers'
      ]
    },
    // Beaches activities
    Beaches: {
      morning: [
        'Sunrise beach yoga session',
        'Early morning swim in calm waters',
        'Beachcombing and shell collecting',
        'Stand-up paddleboarding at dawn',
        'Beachfront breakfast at local cafe'
      ],
      afternoon: [
        'Snorkeling at nearby reef',
        'Beach volleyball with locals',
        'Jet skiing or parasailing',
        'Sailing or catamaran cruise',
        'Beachside massage and relaxation'
      ],
      evening: [
        'Sunset cocktail at beach bar',
        'Moonlit beach walk',
        'Seafood barbecue on the sand',
        'Beach bonfire with music',
        'Night swimming in bioluminescent waters (where available)'
      ]
    },
    // Cultural activities
    Cultural: {
      morning: [
        'Visit to local market or bazaar',
        'Traditional craft workshop',
        'Historical neighborhood walking tour',
        'Museum or art gallery visit',
        'Religious or spiritual site visit'
      ],
      afternoon: [
        'Cultural performance (dance/theater)',
        'Cooking class of local cuisine',
        'Language exchange with locals',
        'Visit to traditional village',
        'Local festival or event attendance'
      ],
      evening: [
        'Traditional music concert',
        'Dinner in a historic setting',
        'Night tour of illuminated monuments',
        'Cultural storytelling session',
        'Visit to local community gathering'
      ]
    },
    // Food activities
    Food: {
      morning: [
        'Breakfast at famous local eatery',
        'Farmers market tour with tastings',
        'Coffee/tea plantation visit',
        'Bakery or pastry-making workshop',
        'Street food breakfast crawl'
      ],
      afternoon: [
        'Food tour of local specialties',
        'Wine/cheese/chocolate tasting',
        'Cooking class with local chef',
        'Visit to food production facility',
        'Food-themed museum visit'
      ],
      evening: [
        'Fine dining reservation',
        'Night food market exploration',
        'Mixology or cocktail workshop',
        'Dinner with local family',
        'Underground supper club experience'
      ]
    },
    // Destination-specific highlights
    destinationHighlights: {
      'Paris, France': {
        Cultural: [
          'Louvre Museum guided tour',
          'Notre-Dame Cathedral visit',
          'Montmartre artists quarter exploration'
        ],
        Food: [
          'Croissant-making workshop',
          'Parisian café culture experience',
          'Cheese and wine tasting in Latin Quarter'
        ],
        History: [
          'Eiffel Tower with historical context',
          'Versailles Palace day trip',
          'Catacombs of Paris tour'
        ]
      },
      'Tokyo, Japan': {
        Cultural: [
          'Meiji Shrine visit',
          'Traditional tea ceremony',
          'Asakusa district exploration'
        ],
        Food: [
          'Sushi-making class',
          'Tsukiji fish market tour',
          'Ramen tasting in Shinjuku'
        ],
        Shopping: [
          'Akihabara electronics district',
          'Harajuku fashion boutiques',
          'Ginza luxury shopping'
        ]
      },
      'New York, USA': {
        Cultural: [
          'Broadway show',
          'Metropolitan Museum of Art',
          'Harlem cultural tour'
        ],
        Food: [
          'Pizza tour of Brooklyn',
          'Bagel-making workshop',
          'International food in Queens'
        ],
        Nightlife: [
          'Jazz club in Greenwich Village',
          'Rooftop bar in Manhattan',
          'Comedy club performance'
        ]
      }
    }
  };
const locationDatabase = {
  'Paris, France': {
    'Louvre Museum': { 
      lat: 48.8606, 
      lng: 2.3376,
      type: 'Museum',
      tags: ['art', 'culture', 'landmark'],
      time_needed: 180, // minutes
      nearby: [
        { name: 'Jardin des Tuileries', distance: 0.2, type: 'Park', walk_time: 3 },
        { name: 'Musée de l\'Orangerie', distance: 0.3, type: 'Museum', walk_time: 5 },
        { name: 'Palais Royal', distance: 0.4, type: 'Historic Site', walk_time: 8 }
      ],
      best_visited: 'morning',
      weather_impact: 'low' // indoor activity
    },
    'Notre-Dame Cathedral': { 
      lat: 48.8530, 
      lng: 2.3499,
      type: 'Historic Site',
      tags: ['architecture', 'religion', 'landmark'],
      time_needed: 90,
      nearby: [
        { name: 'Sainte-Chapelle', distance: 0.3, type: 'Historic Site', walk_time: 6 },
        { name: 'Shakespeare and Company', distance: 0.2, type: 'Bookstore', walk_time: 4 },
        { name: 'Île Saint-Louis', distance: 0.4, type: 'Neighborhood', walk_time: 8 }
      ],
      best_visited: 'afternoon',
      weather_impact: 'medium' // partially outdoor
    },
    'Eiffel Tower': {
      lat: 48.8584,
      lng: 2.2945,
      type: 'Landmark',
      tags: ['iconic', 'views', 'architecture'],
      time_needed: 120,
      nearby: [
        { name: 'Champ de Mars', distance: 0.1, type: 'Park', walk_time: 2 },
        { name: 'Trocadéro Gardens', distance: 0.5, type: 'Park', walk_time: 10 },
        { name: 'Seine River Cruise', distance: 0.3, type: 'Activity', walk_time: 6 }
      ],
      best_visited: 'evening',
      weather_impact: 'high' // entirely outdoor
    }
  },
  'Tokyo, Japan': {
    'Meiji Shrine': { 
      lat: 35.6764, 
      lng: 139.6993,
      type: 'Shrine',
      tags: ['nature', 'culture', 'religion'],
      time_needed: 60,
      nearby: [
        { name: 'Yoyogi Park', distance: 0.3, type: 'Park', walk_time: 5 },
        { name: 'Takeshita Street', distance: 0.5, type: 'Shopping', walk_time: 10 },
        { name: 'Omotesando', distance: 0.6, type: 'Shopping', walk_time: 12 }
      ],
      best_visited: 'morning',
      weather_impact: 'medium' // partially sheltered
    },
    'Shibuya Crossing': {
      lat: 35.6595,
      lng: 139.7006,
      type: 'Landmark',
      tags: ['iconic', 'urban', 'photography'],
      time_needed: 30,
      nearby: [
        { name: 'Hachiko Statue', distance: 0.1, type: 'Landmark', walk_time: 2 },
        { name: 'Shibuya Sky', distance: 0.2, type: 'Observation Deck', walk_time: 4 },
        { name: 'Shibuya Center Street', distance: 0.3, type: 'Shopping', walk_time: 6 }
      ],
      best_visited: 'evening',
      weather_impact: 'high'
    },
    'Tsukiji Outer Market': {
      lat: 35.6655,
      lng: 139.7694,
      type: 'Market',
      tags: ['food', 'shopping', 'culture'],
      time_needed: 120,
      nearby: [
        { name: 'Toyosu Market', distance: 2.5, type: 'Market', transport_time: 15 },
        { name: 'Hamarikyu Gardens', distance: 1.2, type: 'Garden', transport_time: 8 },
        { name: 'Ginza District', distance: 1.5, type: 'Shopping', transport_time: 10 }
      ],
      best_visited: 'morning',
      weather_impact: 'medium' // partially covered
    }
  },
  'New York, USA': {
    'Central Park': {
      lat: 40.7829,
      lng: -73.9654,
      type: 'Park',
      tags: ['nature', 'recreation', 'landmark'],
      time_needed: 180,
      nearby: [
        { name: 'The Met', distance: 0.3, type: 'Museum', walk_time: 5 },
        { name: 'Strawberry Fields', distance: 0.8, type: 'Memorial', walk_time: 15 },
        { name: 'Belvedere Castle', distance: 1.2, type: 'Historic Site', walk_time: 20 }
      ],
      best_visited: 'afternoon',
      weather_impact: 'high'
    },
    'Statue of Liberty': {
      lat: 40.6892,
      lng: -74.0445,
      type: 'Monument',
      tags: ['iconic', 'history', 'views'],
      time_needed: 150,
      nearby: [
        { name: 'Ellis Island', distance: 0.5, type: 'Museum', transport_time: 10 },
        { name: 'Battery Park', distance: 2.0, type: 'Park', transport_time: 15 },
        { name: 'Wall Street', distance: 2.5, type: 'Historic', transport_time: 20 }
      ],
      best_visited: 'morning',
      weather_impact: 'high'
    }
  },
  'Rome, Italy': {
    'Colosseum': {
      lat: 41.8902,
      lng: 12.4924,
      type: 'Historic Site',
      tags: ['ancient', 'architecture', 'landmark'],
      time_needed: 120,
      nearby: [
        { name: 'Roman Forum', distance: 0.1, type: 'Historic Site', walk_time: 2 },
        { name: 'Palatine Hill', distance: 0.2, type: 'Historic Site', walk_time: 5 },
        { name: 'Arch of Constantine', distance: 0.05, type: 'Monument', walk_time: 1 }
      ],
      best_visited: 'morning',
      weather_impact: 'high'
    },
    'Trevi Fountain': {
      lat: 41.9009,
      lng: 12.4833,
      type: 'Landmark',
      tags: ['sculpture', 'baroque', 'popular'],
      time_needed: 30,
      nearby: [
        { name: 'Pantheon', distance: 0.5, type: 'Historic Site', walk_time: 10 },
        { name: 'Piazza Navona', distance: 0.6, type: 'Square', walk_time: 12 },
        { name: 'Spanish Steps', distance: 0.8, type: 'Landmark', walk_time: 15 }
      ],
      best_visited: 'evening',
      weather_impact: 'medium'
    }
  }
};

const activityItems = {
  Adventure: ['Hiking boots', 'Backpack', 'Water bottle', 'Sunscreen'],
  Beaches: ['Swimsuit', 'Sunscreen', 'Beach towel', 'Flip flops'],
  Cultural: ['Modest clothing', 'Scarf (for religious sites)', 'Notebook'],
  Food: ['Food journal', 'Comfortable walking shoes', 'Antacids'],
  History: ['Guidebook', 'Comfortable shoes', 'Camera'],
  Nature: ['Binoculars', 'Insect repellent', 'Hiking shoes'],
  Nightlife: ['Dressy outfit', 'ID', 'Portable phone charger'],
  Shopping: ['Foldable tote bag', 'Extra suitcase space', 'List of desired items']
};

// Duration multipliers for quantity suggestions
const durationMultipliers = {
  '1-3 days': 1,
  '4-7 days': 1.5,
  '8-14 days': 2,
  '15+ days': 3
};

const costDatabase = {
  // Activity costs (per person) with time estimates and booking info
  activities: {
    // Paris Activities
    'Louvre Museum guided tour': { 
      cost: 20, 
      currency: '€', 
      type: 'attraction',
      duration: 120, // minutes
      booking: { 
        advance_days: 7, 
        url: 'https://www.louvre.fr/en/tickets' 
      }
    },
    'Notre-Dame Cathedral visit': { 
      cost: 0, 
      currency: '€', 
      type: 'attraction',
      duration: 90,
      note: 'Free entry, donations accepted'
    },
    'Eiffel Tower summit access': { 
      cost: 26, 
      currency: '€', 
      type: 'attraction',
      duration: 90,
      booking: {
        advance_days: 14,
        url: 'https://www.toureiffel.paris/en/rates-opening-times'
      }
    },
    'Seine River cruise': {
      cost: 15,
      currency: '€',
      type: 'activity',
      duration: 60,
      times: ['11:00', '14:00', '18:00', '21:00']
    },

    // Tokyo Activities
    'Traditional tea ceremony': { 
      cost: 40, 
      currency: '¥', 
      type: 'cultural',
      duration: 60,
      booking: {
        advance_days: 3,
        url: 'https://www.japan-experience.com/tea-ceremony'
      }
    },
    'Sushi-making class': { 
      cost: 90, 
      currency: '¥', 
      type: 'food',
      duration: 120,
      includes: ['meal', 'ingredients', 'recipe card']
    },
    'Akihabara gaming tour': {
      cost: 75,
      currency: '¥',
      type: 'entertainment',
      duration: 180
    },

    // New York Activities
    'Broadway show': { 
      cost: { 
        balcony: 80,
        mezzanine: 120, 
        orchestra: 200 
      },
      currency: '$', 
      type: 'entertainment',
      duration: 150,
      booking: {
        advance_days: 30,
        url: 'https://www.broadway.com'
      }
    },
    'Statue of Liberty ferry': {
      cost: 24,
      currency: '$',
      type: 'attraction',
      duration: 240,
      includes: ['Ellis Island access']
    },

    // Rome Activities
    'Colosseum underground tour': {
      cost: 35,
      currency: '€',
      type: 'historic',
      duration: 90,
      booking: {
        advance_days: 21,
        url: 'https://www.coopculture.it/en/colosseo.cfm'
      }
    }
  },
  
  // Meal cost estimates with dietary options
  meals: {
    'Paris, France': {
      budget: { 
        breakfast: 5, 
        lunch: 10, 
        dinner: 15, 
        currency: '€',
        description: 'Boulangeries, street food, casual cafés'
      },
      midrange: { 
        breakfast: 10, 
        lunch: 20, 
        dinner: 30, 
        currency: '€',
        description: 'Bistros, brasseries, set menus'
      },
      luxury: { 
        breakfast: 20, 
        lunch: 40, 
        dinner: 60, 
        currency: '€',
        description: 'Fine dining, Michelin-starred'
      },
      dietary: {
        vegetarian: { markup: 0.1 },
        vegan: { markup: 0.15 },
        gluten_free: { markup: 0.2 }
      }
    },
    'Tokyo, Japan': {
      budget: { 
        breakfast: 500, 
        lunch: 800, 
        dinner: 1200, 
        currency: '¥',
        description: 'Convenience stores, ramen shops, gyudon'
      },
      midrange: { 
        breakfast: 1000, 
        lunch: 1500, 
        dinner: 3000, 
        currency: '¥',
        description: 'Izakaya, sushi trains, teishoku'
      },
      luxury: { 
        breakfast: 2500, 
        lunch: 5000, 
        dinner: 10000, 
        currency: '¥',
        description: 'Kaiseki, high-end sushi, private dining'
      },
      dietary: {
        vegetarian: { markup: 0.2 },
        vegan: { markup: 0.3 },
        halal: { markup: 0.25 }
      }
    },
    'New York, USA': {
      budget: {
        breakfast: 8,
        lunch: 12,
        dinner: 20,
        currency: '$',
        description: 'Diners, food trucks, delis'
      },
      midrange: {
        breakfast: 15,
        lunch: 25,
        dinner: 45,
        currency: '$',
        description: 'Trendy cafés, ethnic restaurants'
      },
      luxury: {
        breakfast: 30,
        lunch: 60,
        dinner: 120,
        currency: '$',
        description: 'Fine dining, celebrity chef restaurants'
      }
    }
  },
  
  // Transportation costs with alternative options
  transport: {
    'Paris, France': {
      metro: { 
        cost: 1.90, 
        per: 'ride', 
        currency: '€',
        pass: {
          daily: 7.50,
          weekly: 22.80
        }
      },
      taxi: { 
        cost: 1.50, 
        per: 'km', 
        currency: '€', 
        base: 4,
        apps: ['Uber', 'Bolt', 'G7']
      },
      intercityTrain: { 
        cost: { 
          standard: 20,
          first_class: 35 
        },
        per: 'trip', 
        currency: '€',
        booking: 'https://www.sncf.com'
      },
      bike: {
        cost: 1,
        per: '30min',
        currency: '€',
        system: 'Vélib'
      }
    },
    'Tokyo, Japan': {
      metro: { 
        cost: 180, 
        per: 'ride', 
        currency: '¥',
        pass: {
          daily: 800,
          weekly: 4000
        }
      },
      taxi: { 
        cost: 400, 
        per: 'km', 
        currency: '¥', 
        base: 500,
        note: 'Expensive compared to public transport'
      },
      bulletTrain: { 
        cost: 10000, 
        per: 'trip', 
        currency: '¥',
        booking: 'https://japanrailpass.net'
      },
      bus: {
        cost: 210,
        per: 'ride',
        currency: '¥'
      }
    },
    'Rome, Italy': {
      metro: {
        cost: 1.50,
        per: 'ride',
        currency: '€',
        pass: {
          daily: 7,
          weekly: 24
        }
      },
      taxi: {
        cost: 1.10,
        per: 'km',
        currency: '€',
        base: 3.50
      }
    }
  },
};

const itemWeights = {
  // Clothing (weights in grams)
  'T-shirt': 180,
  'Dress shirt': 220,
  'Sweater': 350,
  'Jeans': 500,
  'Dress pants': 400,
  'Shorts': 300,
  'Underwear': 50,
  'Bra': 80,
  'Socks': 40,
  'Heavy winter coat': 1500,
  'Light jacket': 800,
  'Rain jacket': 600,
  'Swimwear': 150,
  'Belt': 100,
  'Pajamas': 400,
  'Scarf': 120,
  'Gloves': 80,
  'Winter hat': 70,
  'Baseball cap': 90,

  // Shoes
  'Running shoes': 800,
  'Dress shoes': 700,
  'Sandals': 500,
  'Hiking boots': 1200,
  'Flip flops': 200,
  'Winter boots': 1500,

  // Toiletries
  'Toothbrush': 20,
  'Toothpaste': 100,
  'Deodorant': 90,
  'Razor': 30,
  'Shampoo (100ml)': 120,
  'Conditioner (100ml)': 120,
  'Moisturizer (50ml)': 60,
  'Sunscreen (100ml)': 150,
  'Makeup bag': 300,
  'Perfume/cologne (50ml)': 150,
  'Hairbrush': 100,
  'Nail clippers': 20,

  // Electronics
  'Smartphone': 200,
  'Laptop': 1500,
  'Tablet': 500,
  'Camera': 600,
  'DSLR with lens': 1200,
  'Headphones': 250,
  'Portable charger': 200,
  'Charger': 100,
  'Travel adapter': 80,

  // Miscellaneous
  'Passport': 50,
  'Wallet': 100,
  'Notebook': 200,
  'Pen': 10,
  'Book (paperback)': 300,
  'Umbrella': 500,
  'Water bottle (empty)': 150,
  'Daypack': 800,
  'Travel pillow': 300,
  'Earplugs': 5,
  'Eye mask': 20,

  // Specialty Items
  'Hiking poles': 600,
  'Tent (2-person)': 2500,
  'Sleeping bag': 1500,
  'Travel towel': 200,
  'First aid kit': 300,
  'Travel iron': 1000,
  'Steamer': 1200,
};

// Volume categories (small, medium, large)
const itemVolumes = {
  // Clothing
  'T-shirt': 'small',
  'Dress shirt': 'medium',
  'Sweater': 'medium',
  'Jeans': 'medium',
  'Dress pants': 'medium',
  'Shorts': 'small',
  'Underwear': 'x-small',
  'Bra': 'x-small',
  'Socks': 'x-small',
  'Heavy winter coat': 'x-large',
  'Light jacket': 'large',
  'Rain jacket': 'medium',
  'Swimwear': 'x-small',
  'Belt': 'x-small',
  'Pajamas': 'medium',
  'Scarf': 'small',
  'Gloves': 'x-small',
  'Winter hat': 'x-small',
  'Baseball cap': 'x-small',

  // Shoes
  'Running shoes': 'large',
  'Dress shoes': 'medium',
  'Sandals': 'small',
  'Hiking boots': 'x-large',
  'Flip flops': 'x-small',
  'Winter boots': 'x-large',

  // Toiletries
  'Toothbrush': 'x-small',
  'Toothpaste': 'x-small',
  'Deodorant': 'x-small',
  'Razor': 'x-small',
  'Shampoo (100ml)': 'small',
  'Conditioner (100ml)': 'small',
  'Moisturizer (50ml)': 'x-small',
  'Sunscreen (100ml)': 'small',
  'Makeup bag': 'small',
  'Perfume/cologne (50ml)': 'x-small',
  'Hairbrush': 'x-small',
  'Nail clippers': 'x-small',

  // Electronics
  'Smartphone': 'x-small',
  'Laptop': 'medium',
  'Tablet': 'small',
  'Camera': 'small',
  'DSLR with lens': 'medium',
  'Headphones': 'small',
  'Portable charger': 'x-small',
  'Charger': 'x-small',
  'Travel adapter': 'x-small',

  // Miscellaneous
  'Passport': 'x-small',
  'Wallet': 'x-small',
  'Notebook': 'small',
  'Pen': 'x-small',
  'Book (paperback)': 'small',
  'Umbrella': 'medium',
  'Water bottle (empty)': 'medium',
  'Daypack': 'medium',
  'Travel pillow': 'medium',
  'Earplugs': 'x-small',
  'Eye mask': 'x-small',

  // Specialty Items
  'Hiking poles': 'large',
  'Tent (2-person)': 'x-large',
  'Sleeping bag': 'large',
  'Travel towel': 'small',
  'First aid kit': 'small',
  'Travel iron': 'medium',
  'Steamer': 'medium',

  // Volume definitions (in liters)
  volumeSizes: {
    'x-small': { min: 0, max: 0.5 },    // Fits in small pockets
    'small': { min: 0.5, max: 2 },      // Fist-sized items
    'medium': { min: 2, max: 5 },       // Hand-sized items
    'large': { min: 5, max: 10 },       // Bulkier items
    'x-large': { min: 10, max: 20 }     // Requires dedicated space
  }
};

const climateDatabase = {
  'Paris, France': {
    monthly: {
      jan: { temp: '1-6°C', conditions: 'cold', items: ['Heavy coat', 'Scarf', 'Gloves', 'Thermal layers', 'Waterproof boots'] },
      feb: { temp: '2-7°C', conditions: 'cold', items: ['Heavy coat', 'Warm hat', 'Thermal layers', 'Umbrella'] },
      mar: { temp: '4-12°C', conditions: 'cool', items: ['Medium coat', 'Layers', 'Waterproof shoes'] },
      apr: { temp: '6-15°C', conditions: 'mild', items: ['Light jacket', 'Sweaters', 'Comfortable walking shoes'] },
      may: { temp: '10-19°C', conditions: 'mild', items: ['Light jacket', 'Cardigan', 'Sunglasses'] },
      jun: { temp: '13-22°C', conditions: 'warm', items: ['Light clothing', 'Sunscreen', 'Sun hat'] },
      jul: { temp: '15-25°C', conditions: 'warm', items: ['Summer clothes', 'Sunglasses', 'Sun protection'] },
      aug: { temp: '15-25°C', conditions: 'warm', items: ['Summer clothes', 'Sunscreen', 'Light scarf'] },
      sep: { temp: '12-21°C', conditions: 'mild', items: ['Light jacket', 'Layers', 'Comfortable shoes'] },
      oct: { temp: '9-16°C', conditions: 'cool', items: ['Medium jacket', 'Sweaters', 'Waterproof shoes'] },
      nov: { temp: '4-10°C', conditions: 'cool', items: ['Warm coat', 'Scarf', 'Gloves'] },
      dec: { temp: '2-7°C', conditions: 'cold', items: ['Heavy coat', 'Winter accessories', 'Warm boots'] }
    },
    essentials: ['Universal adapter', 'Comfortable walking shoes', 'Travel guide', 'City map']
  },
  'Tokyo, Japan': {
    monthly: {
      jan: { temp: '0-9°C', conditions: 'cold', items: ['Heavy coat', 'Thermal layers', 'Warm hat', 'Gloves'] },
      feb: { temp: '1-10°C', conditions: 'cold', items: ['Heavy coat', 'Scarf', 'Warm socks'] },
      mar: { temp: '4-13°C', conditions: 'cool', items: ['Medium coat', 'Layers', 'Umbrella'] },
      apr: { temp: '9-18°C', conditions: 'mild', items: ['Light jacket', 'Cardigan', 'Comfortable shoes'] },
      may: { temp: '14-23°C', conditions: 'mild', items: ['Light layers', 'Sunglasses', 'Light rain jacket'] },
      jun: { temp: '18-25°C', conditions: 'warm-rainy', items: ['Light clothing', 'Umbrella', 'Waterproof shoes'] },
      jul: { temp: '22-30°C', conditions: 'hot-humid', items: ['Breathable clothes', 'Sunscreen', 'Portable fan'] },
      aug: { temp: '23-31°C', conditions: 'hot-humid', items: ['Light summer clothes', 'Sun hat', 'Cooling towels'] },
      sep: { temp: '20-27°C', conditions: 'warm', items: ['Light clothing', 'Sunscreen', 'Umbrella'] },
      oct: { temp: '14-22°C', conditions: 'mild', items: ['Light jacket', 'Layers', 'Comfortable shoes'] },
      nov: { temp: '8-17°C', conditions: 'cool', items: ['Medium jacket', 'Scarf', 'Gloves'] },
      dec: { temp: '3-12°C', conditions: 'cold', items: ['Heavy coat', 'Winter accessories', 'Warm boots'] }
    },
    essentials: ['Pocket WiFi', 'IC Card (Suica/Pasmo)', 'Portable charger', 'Japanese phrasebook']
  },
  'New York, USA': {
    monthly: {
      jan: { temp: '-3-3°C', conditions: 'cold', items: ['Heavy winter coat', 'Thermal underwear', 'Wool hat', 'Insulated gloves'] },
      feb: { temp: '-2-4°C', conditions: 'cold', items: ['Heavy coat', 'Scarf', 'Warm boots', 'Hand warmers'] },
      mar: { temp: '1-9°C', conditions: 'cool', items: ['Medium coat', 'Layers', 'Waterproof shoes'] },
      apr: { temp: '7-16°C', conditions: 'mild', items: ['Light jacket', 'Sweaters', 'Comfortable walking shoes'] },
      may: { temp: '12-21°C', conditions: 'mild', items: ['Light layers', 'Sunglasses', 'Light rain jacket'] },
      jun: { temp: '17-26°C', conditions: 'warm', items: ['Summer clothes', 'Sunscreen', 'Sun hat'] },
      jul: { temp: '20-29°C', conditions: 'hot', items: ['Light clothing', 'Sunscreen', 'Cooling accessories'] },
      aug: { temp: '20-28°C', conditions: 'hot', items: ['Summer clothes', 'Sun protection', 'Reusable water bottle'] },
      sep: { temp: '16-24°C', conditions: 'mild', items: ['Light jacket', 'Layers', 'Comfortable shoes'] },
      oct: { temp: '10-18°C', conditions: 'cool', items: ['Medium jacket', 'Sweaters', 'Warm socks'] },
      nov: { temp: '5-12°C', conditions: 'cool', items: ['Warm coat', 'Scarf', 'Gloves'] },
      dec: { temp: '-1-5°C', conditions: 'cold', items: ['Heavy winter coat', 'Winter accessories', 'Insulated boots'] }
    },
    essentials: ['MetroCard', 'Comfortable walking shoes', 'Portable charger', 'Travel umbrella']
  },
  'Bali, Indonesia': {
    monthly: {
      jan: { temp: '23-31°C', conditions: 'hot-rainy', items: ['Light rain jacket', 'Quick-dry clothes', 'Mosquito repellent'] },
      feb: { temp: '23-31°C', conditions: 'hot-rainy', items: ['Umbrella', 'Waterproof bag', 'Sandals'] },
      mar: { temp: '23-31°C', conditions: 'hot', items: ['Light clothing', 'Sunscreen', 'Sun hat'] },
      apr: { temp: '23-31°C', conditions: 'hot', items: ['Swimwear', 'Cover-ups', 'Sunglasses'] },
      may: { temp: '23-31°C', conditions: 'hot', items: ['Light fabrics', 'Sun protection', 'Reef-safe sunscreen'] },
      jun: { temp: '23-30°C', conditions: 'warm', items: ['Light clothing', 'Beach cover-up', 'Hat'] },
      jul: { temp: '22-29°C', conditions: 'warm', items: ['Evening cover-up', 'Light sweater', 'Comfortable sandals'] },
      aug: { temp: '22-29°C', conditions: 'warm', items: ['Light layers', 'Sun protection', 'Water shoes'] },
      sep: { temp: '23-30°C', conditions: 'warm', items: ['Swimwear', 'Sarong', 'Sun hat'] },
      oct: { temp: '23-31°C', conditions: 'hot', items: ['Light rain jacket', 'Quick-dry towel', 'Waterproof phone case'] },
      nov: { temp: '23-31°C', conditions: 'hot-rainy', items: ['Umbrella', 'Mosquito net', 'Waterproof footwear'] },
      dec: { temp: '23-31°C', conditions: 'hot-rainy', items: ['Light rain gear', 'Waterproof bag', 'Extra swimwear'] }
    },
    essentials: ['Reef-safe sunscreen', 'Mosquito repellent', 'Universal adapter', 'Lightweight backpack']
  },
  // Additional destinations
  'London, UK': {
    monthly: {
      jan: { temp: '2-8°C', conditions: 'cold-rainy', items: ['Waterproof coat', 'Warm layers', 'Scarf', 'Gloves'] },
      feb: { temp: '2-8°C', conditions: 'cold-rainy', items: ['Waterproof boots', 'Umbrella', 'Thermal top'] },
      mar: { temp: '3-11°C', conditions: 'cool-rainy', items: ['Waterproof jacket', 'Layers', 'Comfortable shoes'] },
      apr: { temp: '5-14°C', conditions: 'mild', items: ['Light jacket', 'Sweater', 'Waterproof shoes'] },
      may: { temp: '8-18°C', conditions: 'mild', items: ['Cardigan', 'Light scarf', 'Sunglasses'] },
      jun: { temp: '11-21°C', conditions: 'mild', items: ['Light layers', 'Sun hat', 'Sunscreen'] },
      jul: { temp: '13-23°C', conditions: 'warm', items: ['Summer clothes', 'Light jacket', 'Umbrella'] },
      aug: { temp: '13-23°C', conditions: 'warm', items: ['Light clothing', 'Cardigan', 'Sun protection'] },
      sep: { temp: '11-19°C', conditions: 'mild', items: ['Light jacket', 'Layers', 'Waterproof shoes'] },
      oct: { temp: '8-15°C', conditions: 'cool', items: ['Medium coat', 'Scarf', 'Gloves'] },
      nov: { temp: '4-11°C', conditions: 'cool', items: ['Warm coat', 'Warm hat', 'Waterproof boots'] },
      dec: { temp: '2-8°C', conditions: 'cold', items: ['Heavy coat', 'Winter accessories', 'Thermal socks'] }
    },
    essentials: ['Oyster card', 'Compact umbrella', 'Travel adapter', 'Guidebook']
  },
  'Sydney, Australia': {
    monthly: {
      jan: { temp: '19-26°C', conditions: 'warm', items: ['Summer clothes', 'Sunscreen', 'Swimwear', 'Sun hat'] },
      feb: { temp: '19-26°C', conditions: 'warm', items: ['Light clothing', 'Sunglasses', 'Beach towel'] },
      mar: { temp: '17-25°C', conditions: 'warm', items: ['Light layers', 'Sun protection', 'Comfortable sandals'] },
      apr: { temp: '14-22°C', conditions: 'mild', items: ['Light jacket', 'Cardigan', 'Sunscreen'] },
      may: { temp: '11-19°C', conditions: 'mild', items: ['Medium jacket', 'Jeans', 'Comfortable shoes'] },
      jun: { temp: '8-17°C', conditions: 'cool', items: ['Warm layers', 'Jacket', 'Scarf'] },
      jul: { temp: '7-16°C', conditions: 'cool', items: ['Warm jacket', 'Sweaters', 'Warm hat'] },
      aug: { temp: '8-18°C', conditions: 'cool', items: ['Medium coat', 'Layers', 'Gloves'] },
      sep: { temp: '11-20°C', conditions: 'mild', items: ['Light jacket', 'Cardigan', 'Sunscreen'] },
      oct: { temp: '13-22°C', conditions: 'mild', items: ['Light layers', 'Sun hat', 'Sunglasses'] },
      nov: { temp: '16-24°C', conditions: 'warm', items: ['Summer clothes', 'Sunscreen', 'Swimwear'] },
      dec: { temp: '18-25°C', conditions: 'warm', items: ['Light clothing', 'Sun protection', 'Beach gear'] }
    },
    essentials: ['Opal card', 'SPF 50+ sunscreen', 'Water bottle', 'Sun protective clothing']
  }
};

const expenseCategories = [
  { name: 'Food', color: '#FF6384', icon: '🍔' },
  { name: 'Transport', color: '#36A2EB', icon: '🚕' },
  { name: 'Activities', color: '#FFCE56', icon: '🎭' },
  { name: 'Shopping', color: '#9966FF', icon: '🛍️' },
  { name: 'Accommodation', color: '#4BC0C0', icon: '🏨' },
  { name: 'Souvenirs', color: '#FF9F40', icon: '🎁' },
  { name: 'Emergency', color: '#EB5757', icon: '⚠️' },
  { name: 'Other', color: '#828282', icon: '❔' }
];

const weatherActivities = {
  sunny: [
    'Outdoor walking tour',
    'Beach day',
    'Picnic in the park',
    'Rooftop bar visit',
    'Open-air market',
    'Boat tour',
    'Hiking',
    'Bike rental'
  ],
  rain: [
    'Museum visit',
    'Art gallery',
    'Indoor cooking class',
    'Shopping mall',
    'Aquarium',
    'Spa day',
    'Theater performance',
    'Coffee shop hopping'
  ],
  cloudy: [
    'City walking tour',
    'Zoo visit',
    'Indoor-outdoor hot springs',
    'Food tour',
    'Bookstore exploration',
    'Cafe hopping',
    'Historical sites',
    'Photography walk'
  ],
  snow: [
    'Skiing/snowboarding',
    'Hot chocolate tasting',
    'Ice skating',
    'Winter market',
    'Museum day',
    'Cozy bookstore visit',
    'Spa with hot tubs',
    'Indoor craft workshop'
  ],
  thunderstorm: [
    'Museum marathon',
    'Cooking class',
    'Wine tasting',
    'Escape room',
    'Bowling',
    'Indoor rock climbing',
    'Art workshop',
    'Movie theater'
  ]
};

const weatherPackingItems = {
  sunny: [
    'Sunscreen SPF 30+',
    'Sunglasses',
    'Sun hat',
    'Light, breathable clothing',
    'Reusable water bottle',
    'Lip balm with SPF'
  ],
  rain: [
    'Compact umbrella',
    'Waterproof jacket',
    'Waterproof shoes',
    'Quick-dry towel',
    'Waterproof bag cover',
    'Antifog cloth for glasses'
  ],
  cloudy: [
    'Light jacket',
    'Versatile layers',
    'Comfortable walking shoes',
    'Compact backpack',
    'Light scarf'
  ],
  snow: [
    'Thermal underwear',
    'Winter coat',
    'Warm gloves',
    'Winter hat',
    'Wool socks',
    'Hand warmers',
    'Waterproof boots'
  ],
  thunderstorm: [
    'Waterproof poncho',
    'Waterproof phone case',
    'Extra socks',
    'Quick-dry clothing',
    'Plastic bags for wet items'
  ],
  humid: [
    'Moisture-wicking clothes',
    'Talcum powder',
    'Extra underwear',
    'Portable fan',
    'Anti-chafing balm'
  ]
};

function App() {
  // Form state
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [interests, setInterests] = useState([]);
  
  // Itinerary state
  const [itinerary, setItinerary] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [savedItineraries, setSavedItineraries] = useState([]);
  const [viewMode, setViewMode] = useState('create'); // 'create' or 'view'
  const [currentItineraryIndex, setCurrentItineraryIndex] = useState(null);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const [recommendations, setRecommendations] = useState({
    destinations: [],
    activities: [],
    interests: []
  });
  const [expandedActivity, setExpandedActivity] = useState(null);
  const [selectedDay, setSelectedDay] = useState(null);
  const [packingList, setPackingList] = useState(null);
  const [showPackingList, setShowPackingList] = useState(false);
  const [userPreferences, setUserPreferences] = useState({
  alwaysPack: ['Extra socks', 'Phone charger'], // Default items user always brings
  gender: 'unisex', // 'male', 'female', or 'unisex'
  travelingWithKids: false,
  kidsAgeRange: null, // 'infant', 'toddler', 'child', 'teen'
  specialNeeds: []
});
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [weightEstimate, setWeightEstimate] = useState(null);
  const [checklistItems, setChecklistItems] = useState([]);
  const [newCustomItem, setNewCustomItem] = useState('');
  const [progress, setProgress] = useState(0);
  const [costEstimate, setCostEstimate] = useState(null);
  const [budgetPreference, setBudgetPreference] = useState('midrange');
  const [travelersCount, setTravelersCount] = useState(1);
  const [dailyTransportUsage, setDailyTransportUsage] = useState({
    metro: 2,
    taxi: 5,
    intercity: 0
  });
  const [dailyBudgets, setDailyBudgets] = useState([]);
  const [expenses, setExpenses] = useState({});
  const [newExpense, setNewExpense] = useState({
    day: '',
    category: 'food',
    description: '',
    amount: '',
    currency: 'USD'
  });
  const [expenseLog, setExpenseLog] = useState([]);
  const [categoryBreakdown, setCategoryBreakdown] = useState([]);
  const [filter, setFilter] = useState({
    day: 'all',
    category: 'all',
    minAmount: '',
    maxAmount: ''
  });
  const [weatherForecasts, setWeatherForecasts] = useState({});
  const [weatherLoading, setWeatherLoading] = useState(false);
  const [weatherSuggestions, setWeatherSuggestions] = useState({});
  const [enhancedPackingList, setEnhancedPackingList] = useState(null);
  const [tripData, setTripData] = useState(false);

  // Load saved itineraries from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('savedItineraries');
    if (saved) {
      setSavedItineraries(JSON.parse(saved));
      generateRecommendations(JSON.parse(saved));
    }
  }, []);

  // Save itineraries to localStorage when they change
  useEffect(() => {
    if (savedItineraries.length > 0) {
      localStorage.setItem('savedItineraries', JSON.stringify(savedItineraries));
    }
  }, [savedItineraries]);


// Activity-specific items  
  const calculateTravelTime = (pointA, pointB) => {
  if (!pointA || !pointB) return 15; // Default fallback
  
  // Simple distance calculation (in real app, use proper routing API)
  const latDiff = Math.abs(pointA.lat - pointB.lat);
  const lngDiff = Math.abs(pointA.lng - pointB.lng);
  const distance = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff) * 100;
  
  // Convert to minutes (very rough approximation)
  return Math.max(10, Math.min(60, Math.round(distance * 30)));
};

// Function to optimize activity order using nearest neighbor algorithm
const optimizeDailyRoute = (activities, destination) => {
  if (!activities || activities.length === 0) return activities;
  
  // Get locations for all activities
  const activitiesWithLocations = activities.map(activity => {
    const locationKey = Object.keys(locationDatabase[destination] || {}).find(key => 
      activity.description.includes(key)
    );
    return {
      ...activity,
      location: locationKey ? locationDatabase[destination][locationKey] : null
    };
  });
  
  // If no locations found, return original order
  if (activitiesWithLocations.every(a => !a.location)) {
    return activities;
  }
  
  // Start with the activity that has the earliest start time (usually morning)
  let optimized = [activitiesWithLocations[0]];
  let remaining = [...activitiesWithLocations.slice(1)];
  
  while (remaining.length > 0) {
    const lastLocation = optimized[optimized.length - 1].location;
    
    // Find nearest next activity
    let nearestIndex = 0;
    let minTravelTime = Infinity;
    
    remaining.forEach((activity, index) => {
      const travelTime = calculateTravelTime(lastLocation, activity.location);
      if (travelTime < minTravelTime) {
        minTravelTime = travelTime;
        nearestIndex = index;
      }
    });
    
    // Add travel time to the activity
    const nearestActivity = remaining[nearestIndex];
    optimized.push({
      ...nearestActivity,
      travelTime: minTravelTime
    });
    
    remaining = remaining.filter((_, index) => index !== nearestIndex);
  }
  
  return optimized;
};

  const generateRecommendations = (itineraries) => {
    if (itineraries.length === 0) return;
    
    // Analyze user's travel history
    const allInterests = [];
    const allDestinations = [];
    
    itineraries.forEach(itinerary => {
      allDestinations.push(itinerary.destination);
      itinerary.dailyPlans.forEach(day => {
        allInterests.push(day.primaryInterest);
      });
    });
    
    // Get most frequent interests
    const interestCounts = {};
    allInterests.forEach(interest => {
      interestCounts[interest] = (interestCounts[interest] || 0) + 1;
    });
    
    const topInterests = Object.entries(interestCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(item => item[0]);
    
    // Find similar destinations they haven't visited
    const visitedDestinations = [...new Set(allDestinations)];
    const recommendedDests = [];
    
    Object.entries(destinationDatabase).forEach(([dest, tags]) => {
      if (!visitedDestinations.includes(dest)) {
        const matchScore = tags.filter(tag => topInterests.includes(tag)).length;
        if (matchScore > 0) {
          recommendedDests.push({ dest, score: matchScore });
        }
      }
    });
    
    // Sort by match score and get top 3
    const topDestinations = recommendedDests
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(item => item.dest);
    
    // Recommend new activities based on their interests
    const recommendedActivities = [];
    topInterests.forEach(interest => {
      if (activityDatabase[interest]) {
        const timeSlots = ['morning', 'afternoon', 'evening'];
        timeSlots.forEach(slot => {
          const activities = activityDatabase[interest][slot];
          if (activities) {
            const randomActivity = activities[Math.floor(Math.random() * activities.length)];
            if (!recommendedActivities.includes(randomActivity)) {
              recommendedActivities.push(randomActivity);
            }
          }
        });
      }
    });
    
    setRecommendations({
      destinations: topDestinations,
      activities: recommendedActivities.slice(0, 5),
      interests: topInterests
    });
  };

  const toggleInterest = (interest) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter(item => item !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const getRandomActivity = (interest, timeOfDay, destination) => {
    // Check for destination-specific activities first
    if (destination && activityDatabase.destinationHighlights[destination] && 
        activityDatabase.destinationHighlights[destination][interest]) {
      const destActivities = activityDatabase.destinationHighlights[destination][interest];
      return destActivities[Math.floor(Math.random() * destActivities.length)];
    }
    
    // Fall back to general activities
    if (activityDatabase[interest] && activityDatabase[interest][timeOfDay]) {
      const activities = activityDatabase[interest][timeOfDay];
      return activities[Math.floor(Math.random() * activities.length)];
    }
    
    return `${timeOfDay} activity related to ${interest.toLowerCase()}`;
  };

  const generateItinerary = async () => {
    if (!destination || !startDate || !endDate || interests.length === 0) {
      alert('Please fill in all fields');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1;
      
      const mockItinerary = {
        destination,
        duration: `${days} days`,
        summary: `A wonderful ${days}-day trip to ${destination} focusing on ${interests.join(', ')}.`,
        dailyPlans: Array.from({ length: days }, (_, i) => {
          const currentDate = new Date(new Date(startDate).setDate(new Date(startDate).getDate() + i));
          const dateString = currentDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
          });
          
          const primaryInterest = interests[i % interests.length];

          const activities = [
            {
              time: 'Morning',
              description: getRandomActivity(primaryInterest, 'morning', destination),
              duration: '3-4 hours',
              tips: 'Wear comfortable shoes and bring water'
            },
            {
              time: 'Afternoon',
              description: getRandomActivity(primaryInterest, 'afternoon', destination),
              duration: '3-5 hours',
              tips: 'Great time for photos, light is best'
            },
            {
              time: 'Evening',
              description: getRandomActivity(
                interests.includes('Nightlife') ? 'Nightlife' : primaryInterest, 
                'evening', 
                destination
              ),
              duration: '2-4 hours',
              tips: 'Check dress code if going to formal venues'
            }
          ];
          
          // Optimize the route for this day
          const optimizedActivities = optimizeDailyRoute(activities, destination);
          
          
          return {
            day: i + 1,
            date: dateString,
            primaryInterest,
            activities : optimizedActivities
          };
        })
      };

      setItinerary(mockItinerary);
      
      if (currentItineraryIndex !== null) {
        const updatedItineraries = [...savedItineraries];
        updatedItineraries[currentItineraryIndex] = mockItinerary;
        setSavedItineraries(updatedItineraries);
        setCurrentItineraryIndex(null);
        alert('Itinerary updated successfully!');
      } else {
        setSavedItineraries([...savedItineraries, mockItinerary]);
        alert('Itinerary saved successfully!');
      }
    } catch (error) {
      console.error('Error generating itinerary:', error);
      alert('Failed to generate itinerary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const saveItinerary = () => {
    if (itinerary) {
      setSavedItineraries([...savedItineraries, itinerary]);
      alert('Itinerary saved successfully!');
    }
  };

  const viewSavedItineraries = () => {
    setViewMode('view');
    setItinerary(null);
  };

  const editItinerary = (index) => {
    const selectedItinerary = savedItineraries[index];
    setDestination(selectedItinerary.destination);
    
    const firstDay = selectedItinerary.dailyPlans[0].date;
    const lastDay = selectedItinerary.dailyPlans[selectedItinerary.dailyPlans.length - 1].date;
    
    setStartDate(new Date(firstDay).toISOString().split('T')[0]);
    setEndDate(new Date(lastDay).toISOString().split('T')[0]);
    
    const interestsFromItinerary = [...new Set(selectedItinerary.dailyPlans.map(day => day.primaryInterest))];
    setInterests(interestsFromItinerary);
    
    setCurrentItineraryIndex(index);
    setViewMode('create');
  };

  const deleteItinerary = (index) => {
    if (window.confirm('Are you sure you want to delete this itinerary?')) {
      const updatedItineraries = [...savedItineraries];
      updatedItineraries.splice(index, 1);
      setSavedItineraries(updatedItineraries);
    }
  };

  const getNearbyAttractions = (activityDescription, destination) => {
  const locationKey = Object.keys(locationDatabase[destination] || {}).find(key => 
    activityDescription.includes(key)
  );
  
  if (locationKey && locationDatabase[destination][locationKey].nearby) {
    return locationDatabase[destination][locationKey].nearby;
  }
  return [];
};

const toggleActivityExpand = (dayIndex, activityIndex) => {
    if (expandedActivity === `${dayIndex}-${activityIndex}`) {
      setExpandedActivity(null);
    } else {
      setExpandedActivity(`${dayIndex}-${activityIndex}`);
    }
  };

  const renderActivityCard = (activity, dayIndex, activityIndex, destination) => {
    const nearbyAttractions = getNearbyAttractions(activity.description, destination);
    const isExpanded = expandedActivity === `${dayIndex}-${activityIndex}`;

    return (
      <div key={activityIndex} className="activity-card">
        <div 
          className="activity-header"
          onClick={() => toggleActivityExpand(dayIndex, activityIndex)}
        >
          <div className="activity-time">{activity.time}</div>
          <div className="activity-details">
            <h4>{activity.description}</h4>
            <div className="activity-meta">
              <span className="duration">{activity.duration}</span>
              {activity.travelTime && activityIndex > 0 && (
                <span className="travel-time">
                  Travel: ~{activity.travelTime} min from previous
                </span>
              )}
              {activity.tips && (
                <span className="tips">Tip: {activity.tips}</span>
              )}
            </div>
          </div>
          <div className="expand-icon">
            {isExpanded ? '−' : '+'}
          </div>
        </div>
        
        {isExpanded && nearbyAttractions.length > 0 && (
          <div className="nearby-attractions">
            <h5>Nearby Attractions</h5>
            <div className="attractions-grid">
              {nearbyAttractions.map((attraction, idx) => (
                <div key={idx} className="attraction-card">
                  <h6>{attraction.name}</h6>
                  <p className="attraction-type">{attraction.type}</p>
                  <p className="attraction-distance">{attraction.distance} km away</p>
                  <button 
                    className="add-to-plan-btn"
                    onClick={() => alert(`Adding ${attraction.name} to your plan`)}
                  >
                    Add to Plan
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  // Get current season based on travel dates
  const getSeason = (startDate) => {
    if (!startDate) return 'summer';
    const date = new Date(startDate);
    const month = date.getMonth() + 1;
    
    if (month >= 3 && month <= 5) return 'spring';
    if (month >= 6 && month <= 8) return 'summer';
    if (month >= 9 && month <= 11) return 'fall';
    return 'winter';
  };

  // Get duration category
  const getDurationCategory = (startDate, endDate) => {
    if (!startDate || !endDate) return '1-3 days';
    const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)) + 1;
    
    if (days <= 3) return '1-3 days';
    if (days <= 7) return '4-7 days';
    if (days <= 14) return '8-14 days';
    return '15+ days';
  };

// Updated getSeason function to use exact month
const getMonthData = (date) => {
  if (!date) return climateDatabase['Paris, France'].monthly.jan; // Default fallback
  
  const month = new Date(date).getMonth();
  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  return months[month];
};

  // Generate packing list
  const generatePackingList = () => {
    if (!itinerary || !startDate || !endDate) return;
    
    const season = getSeason(startDate);
    const durationCategory = getDurationCategory(startDate, endDate);
    const multiplier = durationMultipliers[durationCategory];
    const destinationData = climateDatabase[itinerary.destination] || climateDatabase['Paris, France']; // Default
    
    const monthKey = getMonthData(startDate);
    const monthData = destinationData.monthly[monthKey] || destinationData.monthly.jan;

    // Get all unique interests from the itinerary
    const tripInterests = [...new Set(itinerary.dailyPlans.map(day => day.primaryInterest))];
    
    // Base items
    const baseItems = [
      ...destinationData.essentials,
      ...monthData.items,
      ...userPreferences.alwaysPack
     // ...destinationData.season[season].items
    ];
    
    if (userPreferences.gender === 'female') {
    baseItems.push('Pashmina/scarf', 'Compact mirror', 'Extra hair ties');
  } else if (userPreferences.gender === 'male') {
    baseItems.push('Extra razor blades', 'Travel-sized cologne');
  }
    // Activity-specific items
    const activitySpecificItems = tripInterests.reduce((items, interest) => {
      return [...items, ...(activityItems[interest] || [])];
    }, []);
    
    // Clothing quantities
    const clothingItems = [
    `Tops (${Math.ceil(3 * multiplier) + (userPreferences.gender === 'female' ? 1 : 0)})`,
    `Bottoms (${Math.ceil(2 * multiplier)})`,
    `Underwear (${Math.ceil(4 * multiplier) + 2})`, // Extra underwear
    `Socks (${Math.ceil(4 * multiplier) + (userPreferences.alwaysPack.includes('Extra socks') ? 3 : 0)})`,
    monthData.conditions.includes('cold') ? `Warm layers (${Math.ceil(2 * multiplier)})` : null
  ].filter(Boolean);
    
    // Toiletries
    const toiletries = [
    'Toothbrush',
    'Toothpaste',
    'Deodorant',
    'Shampoo',
    'Conditioner',
    ...(userPreferences.gender === 'female' ? ['Makeup essentials', 'Feminine hygiene products'] : []),
    ...(userPreferences.gender === 'male' ? ['Razor', 'Shaving cream'] : []),
    'Medications',
    'First aid kit',
    ...userPreferences.specialNeeds
  ];
    
  const familyItems = userPreferences.travelingWithKids ? [
    'Child snacks',
    'Small toys/books',
    'Baby wipes',
    ...(userPreferences.kidsAgeRange === 'infant' ? [
      'Diapers',
      'Baby carrier',
      'Portable crib sheet'
    ] : []),
    ...(userPreferences.kidsAgeRange === 'toddler' ? [
      'Stroller',
      'Sippy cup',
      'Child safety harness'
    ] : []),
    ...(userPreferences.kidsAgeRange === 'child' ? [
      'Child-sized headphones',
      'Activity books',
      'Favorite stuffed animal'
    ] : []),
    ...(userPreferences.kidsAgeRange === 'teen' ? [
      'Extra phone charger',
      'Headphones',
      'Travel journal'
    ] : [])
  ] : [];

  // Electronics
  const electronics = [
    'Phone',
    'Charger',
    'Camera',
    'Headphones',
    'Power bank',
    ...(userPreferences.travelingWithKids ? ['Tablet with kids content'] : [])
  ];
    
    // Documents
    const documents = [
    'Passport',
    'Travel insurance',
    'Boarding passes',
    'Hotel reservations',
    'Emergency contacts',
    ...(userPreferences.travelingWithKids ? ['Child ID documents', 'Medical consent forms'] : [])
  ];

    
    setPackingList({
      destination: itinerary.destination,
      season : monthKey,
      temperature: monthData.temp,
      duration: durationCategory,
      categories: [
        { name: 'Essentials', items: baseItems },
        { name: 'Clothing', items: clothingItems },
        { name: 'Activity Gear', items: [...new Set(activitySpecificItems)] },
        { name: 'Toiletries', items: toiletries },
      ...(userPreferences.travelingWithKids ? [{ name: 'Family Items', items: familyItems }] : []),
        { name: 'Electronics', items: electronics },
        { name: 'Documents', items: documents }
      ]
    });
    setShowPackingList(true);
  };

  const UserPreferencesModal = ({ isOpen, onClose, preferences, setPreferences }) => {
  const [localPrefs, setLocalPrefs] = useState(preferences);

  const handleSubmit = (e) => {
    e.preventDefault();
    setPreferences(localPrefs);
    onClose();
  };

  return (
    <div className={`modal ${isOpen ? 'open' : ''}`}>
      <div className="modal-content">
        <h2>Personalize Your Packing List</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Items I Always Pack:</label>
            <input
              type="text"
              value={localPrefs.alwaysPack.join(', ')}
              onChange={(e) => setLocalPrefs({
                ...localPrefs,
                alwaysPack: e.target.value.split(',').map(item => item.trim()).filter(Boolean)
              })}
              placeholder="Extra socks, favorite pillow, etc."
            />
          </div>
          
          <div className="form-group">
            <label>Gender-Specific Items:</label>
            <select
              value={localPrefs.gender}
              onChange={(e) => setLocalPrefs({...localPrefs, gender: e.target.value})}
            >
              <option value="unisex">No specific preferences</option>
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={localPrefs.travelingWithKids}
                onChange={(e) => setLocalPrefs({
                  ...localPrefs,
                  travelingWithKids: e.target.checked,
                  kidsAgeRange: e.target.checked ? localPrefs.kidsAgeRange || 'child' : null
                })}
              />
              Traveling with children
            </label>
            
            {localPrefs.travelingWithKids && (
              <select
                value={localPrefs.kidsAgeRange}
                onChange={(e) => setLocalPrefs({...localPrefs, kidsAgeRange: e.target.value})}
              >
                <option value="infant">Infant (0-2 years)</option>
                <option value="toddler">Toddler (2-5 years)</option>
                <option value="child">Child (5-12 years)</option>
                <option value="teen">Teen (13+ years)</option>
              </select>
            )}
          </div>
          
          <div className="form-group">
            <label>Special Needs/Medical Items:</label>
            <input
              type="text"
              value={localPrefs.specialNeeds.join(', ')}
              onChange={(e) => setLocalPrefs({
                ...localPrefs,
                specialNeeds: e.target.value.split(',').map(item => item.trim()).filter(Boolean)
              })}
              placeholder="Prescriptions, medical devices, etc."
            />
          </div>
          
          <div className="modal-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Save Preferences</button>
          </div>
        </form>
      </div>
    </div>
  );
};


// Calculate weight and volume estimates
const calculateEstimates = () => {
  if (!packingList) return;
  
  let totalWeight = 0;
  let volumeCount = { small: 0, medium: 0, large: 0 };
  
  packingList.categories.forEach(category => {
    category.items.forEach(item => {
      // Extract base item name (without quantity)
      const baseItem = item.replace(/\(\d+\)/, '').trim();
      
      // Calculate weight
      const itemWeight = itemWeights[baseItem] || 100; // Default 100g
      const quantity = item.match(/\((\d+)\)/)?.[1] || 1;
      totalWeight += itemWeight * quantity;
      
      // Calculate volume
      const itemVolume = itemVolumes[baseItem] || 'medium';
      volumeCount[itemVolume] += quantity;
    });
  });
  
  setWeightEstimate({
    total: totalWeight / 1000, // Convert to kg
    volume: volumeCount,
    bags: calculateBagsNeeded(volumeCount)
  });
};

// Helper to calculate bags needed
const calculateBagsNeeded = (volumes) => {
  const totalItems = volumes.small + volumes.medium + volumes.large;
  if (totalItems <= 20) return '1 carry-on bag';
  if (totalItems <= 40) return '1 checked bag + 1 carry-on';
  return '2 checked bags + 1 carry-on';
};

useEffect(() => {
  if (packingList) {
    const items = packingList.categories.flatMap(category => 
        category.items.map(item => ({
          id: `${category.name}-${item}`,
          text: item,
          category: category.name,
          checked: false,
          custom: false
        }))
      );
      setChecklistItems(items);
    calculateEstimates();
  }
}, [packingList]);

useEffect(() => {
    if (checklistItems.length > 0) {
      const checkedCount = checklistItems.filter(item => item.checked).length;
      setProgress(Math.round((checkedCount / checklistItems.length) * 100));
    }
  }, [checklistItems]);

  const toggleChecklistItem = (id) => {
    setChecklistItems(checklistItems.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const addCustomItem = () => {
    if (newCustomItem.trim()) {
      const newItem = {
        id: `custom-${Date.now()}`,
        text: newCustomItem,
        category: 'Custom Items',
        checked: false,
        custom: true
      };
      setChecklistItems([...checklistItems, newItem]);
      setNewCustomItem('');
    }
  };

  const removeCustomItem = (id) => {
    setChecklistItems(checklistItems.filter(item => item.id !== id));
  };

  const saveChecklist = () => {
    localStorage.setItem(`checklist-${packingList.destination}`, JSON.stringify(checklistItems));
    alert('Checklist saved!');
  };

  const loadChecklist = () => {
    const saved = localStorage.getItem(`checklist-${packingList.destination}`);
    if (saved) {
      setChecklistItems(JSON.parse(saved));
    }
  };

  // Calculate cost estimates when itinerary changes
  useEffect(() => {
    if (itinerary) {
      calculateCostEstimates();
    }
  }, [itinerary, budgetPreference, travelersCount, dailyTransportUsage]);

  const calculateCostEstimates = () => {
    // Activity costs
    const activityCosts = itinerary.dailyPlans.flatMap(day => 
      day.activities.map(activity => {
        const activityKey = Object.keys(costDatabase.activities).find(key => 
          activity.description.includes(key)
        );
        return activityKey ? costDatabase.activities[activityKey] : null;
      }).filter(Boolean)
    );
    
    const totalActivityCost = activityCosts.reduce((sum, item) => sum + item.cost, 0) * travelersCount;
    
    // Meal costs
    const mealData = costDatabase.meals[itinerary.destination] || costDatabase.meals['Paris, France'];
    const dailyMealCost = mealData[budgetPreference].breakfast + 
                         mealData[budgetPreference].lunch + 
                         mealData[budgetPreference].dinner;
    const totalMealCost = dailyMealCost * itinerary.dailyPlans.length * travelersCount;
    
    // Transport costs
    const transportData = costDatabase.transport[itinerary.destination] || costDatabase.transport['Paris, France'];
    const dailyTransportCost = 
      (transportData.metro?.cost * dailyTransportUsage.metro || 0) +
      (transportData.taxi?.cost * dailyTransportUsage.taxi + (transportData.taxi?.base || 0) || 0);
    
    const totalTransportCost = 
      dailyTransportCost * itinerary.dailyPlans.length +
      (transportData.intercityTrain?.cost * dailyTransportUsage.intercity || 0);
    
    setCostEstimate({
      activities: {
        total: totalActivityCost,
        currency: activityCosts[0]?.currency || '€',
        breakdown: activityCosts
      },
      meals: {
        total: totalMealCost,
        currency: mealData[budgetPreference].currency,
        perDay: dailyMealCost,
        budgetLevel: budgetPreference
      },
      transport: {
        total: totalTransportCost,
        currency: transportData.metro.currency,
        daily: dailyTransportCost,
        breakdown: transportData
      },
      total: totalActivityCost + totalMealCost + totalTransportCost,
      currency: mealData[budgetPreference].currency // Default currency
    });
  };

  // Initialize daily budgets when cost estimate is available
  useEffect(() => {
    if (costEstimate && itinerary) {
      const dailyBudget = Math.round(costEstimate.total / itinerary.dailyPlans.length);
      const budgets = itinerary.dailyPlans.map(day => ({
        date: day.date,
        dayNumber: day.day,
        budget: dailyBudget,
        currency: costEstimate.currency,
        spent: 0
      }));
      setDailyBudgets(budgets);
      
      // Initialize empty expenses for each day
      const initialExpenses = {};
      itinerary.dailyPlans.forEach(day => {
        initialExpenses[day.day] = [];
      });
      setExpenses(initialExpenses);
    }
  }, [costEstimate, itinerary]);

  useEffect(() => {
    if (dailyBudgets.length > 0) {
      const updatedBudgets = dailyBudgets.map(budget => {
        const dayExpenses = expenses[budget.dayNumber] || [];
        const spent = dayExpenses.reduce((sum, expense) => sum + expense.amount, 0);
        return { ...budget, spent };
      });
      setDailyBudgets(updatedBudgets);
    }
  }, [expenses]);


  const addExpense = () => {
    if (!newExpense.day || !newExpense.description || !newExpense.amount) return;
    
    const amount = parseFloat(newExpense.amount);
    if (isNaN(amount)) return;
    
    const expense = {
      id: Date.now(),
      ...newExpense,
      amount,
      timestamp: new Date().toISOString()
    };
    
    setExpenses(prev => ({
      ...prev,
      [expense.day]: [...(prev[expense.day] || []), expense]
    }));
    
    setNewExpense({
      day: '',
      category: 'food',
      description: '',
      amount: '',
      currency: dailyBudgets[0]?.currency || 'USD'
    });
  };

  const deleteExpense = (day, id) => {
    setExpenses(prev => ({
      ...prev,
      [day]: prev[day].filter(exp => exp.id !== id)
    }));
  };


useEffect(() => {
    if (dailyBudgets.length > 0) {
      const allExpenses = dailyBudgets.flatMap(day => {
        const dayExpenses = expenses[day.dayNumber] || [];
        return dayExpenses.map(exp => ({
          ...exp,
          date: day.date,
          dayNumber: day.dayNumber
        }));
      });
      setExpenseLog(allExpenses);
    }
  }, [expenses, dailyBudgets]);

  useEffect(() => {
    const filteredExpenses = filterExpenses(expenseLog);
    const breakdown = expenseCategories.map(cat => {
      const categoryExpenses = filteredExpenses.filter(exp => exp.category === cat.name.toLowerCase());
      const total = categoryExpenses.reduce((sum, exp) => sum + exp.amount, 0);
      return {
        name: cat.name,
        value: total,
        color: cat.color,
        icon: cat.icon,
        count: categoryExpenses.length
      };
    }).filter(item => item.value > 0);
    
    setCategoryBreakdown(breakdown);
  }, [expenseLog, filter]);

  const filterExpenses = (expenses) => {
    return expenses.filter(exp => {
      // Day filter
      if (filter.day !== 'all' && exp.dayNumber !== parseInt(filter.day)) return false;
      
      // Category filter
      if (filter.category !== 'all' && exp.category !== filter.category) return false;
      
      // Amount filters
      if (filter.minAmount && exp.amount < parseFloat(filter.minAmount)) return false;
      if (filter.maxAmount && exp.amount > parseFloat(filter.maxAmount)) return false;
      
      return true;
    });
  };

  const getCategoryColor = (categoryName) => {
    const category = expenseCategories.find(cat => cat.name.toLowerCase() === categoryName);
    return category ? category.color : '#828282';
  };

  const getCategoryIcon = (categoryName) => {
    const category = expenseCategories.find(cat => cat.name.toLowerCase() === categoryName);
    return category ? category.icon : '❔';
  };

  // Mock weather service (in a real app, replace with API calls)
const fetchWeatherForecast = async (destination, date) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock data based on destination and season
  const seasons = {
    winter: ['snow', 'cloudy', 'fog'],
    spring: ['rain', 'partly-cloudy', 'sunny'],
    summer: ['sunny', 'partly-cloudy', 'thunderstorm'],
    fall: ['rain', 'cloudy', 'sunny']
  };
  
  const season = getSeason(date);
  const possibleWeather = seasons[season];
  const weatherType = possibleWeather[Math.floor(Math.random() * possibleWeather.length)];
  
  // Temperature ranges by season and destination
  const tempRanges = {
  'Paris, France': {
    winter: { 
      min: 0, 
      max: 8,
      avg_rainfall: 55, // mm/month
      daylight: 8.5,    // hours/day
      conditions: ['cold', 'foggy', 'occasional snow']
    },
    spring: { 
      min: 8, 
      max: 16,
      avg_rainfall: 45,
      daylight: 12,
      conditions: ['mild', 'changeable', 'sunny spells']
    },
    summer: { 
      min: 15, 
      max: 25,
      avg_rainfall: 35,
      daylight: 16,
      conditions: ['warm', 'sunny', 'occasional thunderstorms']
    },
    fall: { 
      min: 7, 
      max: 15,
      avg_rainfall: 50,
      daylight: 10,
      conditions: ['cool', 'windy', 'rainy']
    }
  },
  'Tokyo, Japan': {
    winter: { 
      min: 2, 
      max: 10,
      avg_rainfall: 45,
      daylight: 9,
      conditions: ['cold', 'dry', 'sunny']
    },
    spring: { 
      min: 10, 
      max: 18,
      avg_rainfall: 125,
      daylight: 12,
      conditions: ['mild', 'humid', 'cherry blossoms']
    },
    summer: { 
      min: 22, 
      max: 30,
      avg_rainfall: 165,
      daylight: 14,
      conditions: ['hot', 'humid', 'typhoon season']
    },
    fall: { 
      min: 12, 
      max: 20,
      avg_rainfall: 130,
      daylight: 11,
      conditions: ['pleasant', 'breezy', 'clear skies']
    }
  },
  'New York, USA': {
    winter: { 
      min: -3, 
      max: 4,
      avg_rainfall: 80,
      daylight: 9,
      conditions: ['cold', 'snowy', 'windy']
    },
    spring: { 
      min: 5, 
      max: 16,
      avg_rainfall: 100,
      daylight: 12,
      conditions: ['cool', 'rainy', 'unpredictable']
    },
    summer: { 
      min: 20, 
      max: 29,
      avg_rainfall: 95,
      daylight: 15,
      conditions: ['hot', 'humid', 'sunny']
    },
    fall: { 
      min: 10, 
      max: 18,
      avg_rainfall: 90,
      daylight: 11,
      conditions: ['crisp', 'clear', 'fall foliage']
    }
  },
  'Sydney, Australia': {
    winter: { 
      min: 8, 
      max: 17,
      avg_rainfall: 75,
      daylight: 10,
      conditions: ['mild', 'sunny', 'cool nights']
    },
    spring: { 
      min: 13, 
      max: 22,
      avg_rainfall: 90,
      daylight: 12,
      conditions: ['pleasant', 'blooming', 'variable']
    },
    summer: { 
      min: 19, 
      max: 26,
      avg_rainfall: 85,
      daylight: 14,
      conditions: ['warm', 'humid', 'occasional heatwaves']
    },
    fall: { 
      min: 15, 
      max: 22,
      avg_rainfall: 100,
      daylight: 11,
      conditions: ['mild', 'sunny', 'less humid']
    }
  },
  'Rio de Janeiro, Brazil': {
    winter: { 
      min: 18, 
      max: 24,
      avg_rainfall: 50,
      daylight: 11,
      conditions: ['warm', 'dry', 'sunny']
    },
    spring: { 
      min: 20, 
      max: 26,
      avg_rainfall: 85,
      daylight: 12,
      conditions: ['hot', 'humid', 'increasing rain']
    },
    summer: { 
      min: 23, 
      max: 30,
      avg_rainfall: 120,
      daylight: 13,
      conditions: ['very hot', 'humid', 'frequent storms']
    },
    fall: { 
      min: 21, 
      max: 27,
      avg_rainfall: 95,
      daylight: 12,
      conditions: ['warm', 'rainy', 'tropical']
    }
  },

};

  
  const range = tempRanges[destination]?.[season] || { min: 10, max: 20 };
  const temp = Math.round(range.min + Math.random() * (range.max - range.min));
  
  return {
    date,
    high: temp + 3,
    low: temp - 3,
    condition: weatherType,
    precipitation: weatherType === 'rain' ? Math.round(Math.random() * 30) : 0,
    humidity: Math.round(50 + Math.random() * 50),
    wind: Math.round(5 + Math.random() * 15),
    icon: getWeatherIcon(weatherType)
  };
};

const getWeatherIcon = (condition) => {
  const size = 36;
  switch(condition) {
    case 'sunny': return <WiDaySunny size={size} color="#F6E05E" />;
    case 'rain': return <WiRain size={size} color="#63B3ED" />;
    case 'cloudy': 
    case 'partly-cloudy': return <WiCloudy size={size} color="#A0AEC0" />;
    case 'snow': return <WiSnow size={size} color="#BEE3F8" />;
    case 'thunderstorm': return <WiThunderstorm size={size} color="#805AD5" />;
    case 'fog': return <WiFog size={size} color="#CBD5E0" />;
    default: return <WiDaySunny size={size} color="#F6E05E" />;
  }
};

useEffect(() => {
    if (itinerary?.dailyPlans) {
      fetchAllWeatherData();
    }
  }, [itinerary]);

  const fetchAllWeatherData = async () => {
    setWeatherLoading(true);
    const forecasts = {};
    
    for (const day of itinerary.dailyPlans) {
      forecasts[day.date] = await fetchWeatherForecast(itinerary.destination, day.date);
    }
    
    setWeatherForecasts(forecasts);
    setWeatherLoading(false);
  };

   // Weather-based activity recommendations


// Get suitable activities for weather condition
const getWeatherActivities = (condition) => {
  const normalizedCondition = condition.includes('rain') ? 'rain' : 
                            condition.includes('snow') ? 'snow' :
                            condition.includes('thunder') ? 'thunderstorm' :
                            condition.includes('cloud') ? 'cloudy' : 'sunny';
  return weatherActivities[normalizedCondition] || [];
};

 useEffect(() => {
    if (Object.keys(weatherForecasts).length > 0) {
      const suggestions = {};
      Object.entries(weatherForecasts).forEach(([date, forecast]) => {
        suggestions[date] = getWeatherActivities(forecast.condition);
      });
      setWeatherSuggestions(suggestions);
    }
  }, [weatherForecasts]);

// Modify packing list based on weather forecasts
const enhancePackingListWithWeather = (packingList, weatherForecasts) => {
  if (!packingList || !weatherForecasts) return packingList;
  
  // Get all weather conditions during the trip
  const tripWeatherConditions = Object.values(weatherForecasts).map(w => 
    w.condition.includes('rain') ? 'rain' :
    w.condition.includes('snow') ? 'snow' :
    w.condition.includes('thunder') ? 'thunderstorm' :
    w.condition.includes('cloud') ? 'cloudy' :
    w.humidity > 70 ? 'humid' : 'sunny'
  );
  
  // Get unique weather conditions for the trip
  const uniqueWeatherConditions = [...new Set(tripWeatherConditions)];
  
  // Add weather-specific items to essentials
  const weatherItems = uniqueWeatherConditions.flatMap(condition => 
    weatherPackingItems[condition] || []
  );
  
  // Avoid duplicates
  const uniqueWeatherItems = [...new Set(weatherItems)];
  
  // Create new packing list with weather items
  const newCategories = packingList.categories.map(category => {
    if (category.name === 'Essentials') {
      return {
        ...category,
        items: [...new Set([...category.items, ...uniqueWeatherItems])]
      };
    }
    return category;
  });
  
  return {
    ...packingList,
    categories: newCategories,
    weatherConsiderations: uniqueWeatherConditions
  };
};

 useEffect(() => {
    if (packingList && Object.keys(weatherForecasts).length > 0) {
      const newPackingList = enhancePackingListWithWeather(packingList, weatherForecasts);
      setEnhancedPackingList(newPackingList);
    } else {
      setEnhancedPackingList(packingList);
    }
  }, [packingList, weatherForecasts]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>AI Travel Itinerary Planner</h1>
        <p>Let us plan your perfect trip based on your preferences</p>
      </header>

      <div className="planner-actions">
        <button 
          className={`mode-switch-btn ${viewMode === 'create' ? 'active' : ''}`}
          onClick={() => setViewMode('create')}
        >
          Create New
        </button>
        <button 
          className={`mode-switch-btn ${viewMode === 'view' ? 'active' : ''}`}
          onClick={viewSavedItineraries}
        >
          View Saved
        </button>
        {savedItineraries.length > 0 && (
          <button 
            className={`mode-switch-btn ${showRecommendations ? 'active' : ''}`}
            onClick={() => setShowRecommendations(!showRecommendations)}
          >
            {showRecommendations ? 'Hide Recommendations' : 'Show Recommendations'}
          </button>
        )}
      </div>

      {showRecommendations && savedItineraries.length > 0 && (
        <div className="recommendations-section">
          <h2>Personalized Recommendations</h2>
          <p>Based on your travel history, we think you might enjoy:</p>
          
          <div className="recommendation-category">
            <h3>Destinations</h3>
            <div className="recommendation-list">
              {recommendations.destinations.length > 0 ? (
                recommendations.destinations.map((dest, index) => (
                  <div key={index} className="recommendation-card">
                    <h4>{dest}</h4>
                    <p>Matches your interests in: {destinationDatabase[dest].join(', ')}</p>
                    <button onClick={() => {
                      setDestination(dest);
                      setViewMode('create');
                      setShowRecommendations(false);
                    }}>
                      Plan Trip Here
                    </button>
                  </div>
                ))
              ) : (
                <p>No destination recommendations available</p>
              )}
            </div>
          </div>
          
          <div className="recommendation-category">
            <h3>Activities</h3>
            <div className="recommendation-list">
              {recommendations.activities.length > 0 ? (
                recommendations.activities.map((activity, index) => (
                  <div key={index} className="recommendation-card">
                    <p>{activity}</p>
                  </div>
                ))
              ) : (
                <p>No activity recommendations available</p>
              )}
            </div>
          </div>
          
          <div className="recommendation-category">
            <h3>Your Top Interests</h3>
            <div className="interests-container">
              {recommendations.interests.map((interest, index) => (
                <span key={index} className="interest-tag">{interest}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      { !showRecommendations && viewMode === 'create' ? (
        <div className="planner-container">
          <div className="input-section">
            <div className="form-group">
              <label htmlFor="destination">Destination</label>
              <input
                type="text"
                id="destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where do you want to go?"
                list="popularDestinations"
              />
              <datalist id="popularDestinations">
                {popularDestinations.map((place, index) => (
                  <option key={index} value={place} />
                ))}
              </datalist>
            </div>

            <div className="date-group">
              <div className="form-group">
                <label htmlFor="startDate">Start Date</label>
                <input
                  type="date"
                  id="startDate"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label htmlFor="endDate">End Date</label>
                <input
                  type="date"
                  id="endDate"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate || new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Interests (Select at least one)</label>
              <div className="interests-container">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    className={`interest-btn ${interests.includes(interest) ? 'selected' : ''}`}
                    onClick={() => toggleInterest(interest)}
                    type="button"
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className="generate-btn" 
              onClick={generateItinerary}
              disabled={isLoading}
            >
              {isLoading 
                ? 'Generating...' 
                : currentItineraryIndex !== null 
                  ? 'Update Itinerary' 
                  : 'Generate Itinerary'}
            </button>
          </div>

          {itinerary && (
            <div className="itinerary-section">
              <h2>Your {itinerary.duration} Itinerary for {itinerary.destination}</h2>
              <p className="itinerary-summary">{itinerary.summary}</p>
              <div className="optimization-note">
            <p>✨ Your daily routes have been optimized for minimal travel time between activities.</p>
          </div>
              <div className="daily-plans">
                {itinerary.dailyPlans.map((dayPlan,  dayIndex) => (
                  <div key={dayPlan.day} className="day-plan">
                    <div className="day-header">
                      <h3>Day {dayPlan.day} - {dayPlan.date}</h3>
                      <span className="interest-tag">{dayPlan.primaryInterest}</span>
                    </div>
                    <div className="activities-container">
                      {dayPlan.activities.map((activity, activityIndex) => (
                        renderActivityCard(activity, dayIndex, activityIndex, itinerary.destination)
                      ))}
                    </div>
                    <div className="route-summary">
                  <p>Estimated total travel time this day: {
                    dayPlan.activities.reduce((total, activity, idx) => 
                      total + (idx > 0 ? (activity.travelTime || 15) : 0), 0)
                  } minutes</p>
                </div>
                  </div>
                ))}
                {itinerary?.dailyPlans.map((dayPlan) => {
    const weather = weatherForecasts[dayPlan.date];
    
    return (
      <div key={dayPlan.day} className="day-plan">
        <div className="day-header">
          <div>
            <h3>Day {dayPlan.day} - {dayPlan.date}</h3>
            <span className="interest-tag">{dayPlan.primaryInterest}</span>
          </div>
          
          {weather ? (
            <div className="weather-summary">
              <div className="weather-icon">
                {weather.icon}
                <span>{weather.condition.replace('-', ' ')}</span>
              </div>
              <div className="weather-temp">
                <span className="high">{weather.high}°</span>
                <span className="low">{weather.low}°</span>
              </div>
            </div>
          ) : weatherLoading ? (
            <div className="weather-loading">Loading...</div>
          ) : null}
        </div>
        
        {weather && (
          <div className="weather-details">
            <div className="weather-detail">
              <span>Precipitation</span>
              <span>{weather.precipitation}%</span>
            </div>
            <div className="weather-detail">
              <span>Humidity</span>
              <span>{weather.humidity}%</span>
            </div>
            <div className="weather-detail">
              <span>Wind</span>
              <span>{weather.wind} km/h</span>
            </div>
          </div>
        )}
        
        {weather && weatherSuggestions[dayPlan.date]?.length > 0 && (
    <div className="weather-suggestions">
      <h4>Great for:</h4>
      <div className="suggestion-tags">
        {weatherSuggestions[dayPlan.date]
          .slice(0, 4) // Show top 4 suggestions
          .map((activity, index) => (
            <span key={index} className="suggestion-tag">
              {activity}
            </span>
          ))}
      </div>
    </div>
  )}
      </div>
    );
  })}
              </div>

              <div className="itinerary-actions">
                <button className="print-btn" onClick={() => window.print()}>
                  Print Itinerary
                </button>
                <button className="save-btn" onClick={saveItinerary}>
                  Save Itinerary
                </button>
                <button 
                  className="packing-list-btn"
                  onClick={generatePackingList}
                >
                   Generate Packing List
                </button>
                <button 
                  className="preferences-btn"
                  onClick={() => setShowPreferencesModal(true)}
                >
                  Personalize Packing Preferences
                </button>
                <button 
                  className="preferences-btn"
                  onClick={() => setTripData(!tripData)}
                >
                  Personalize Trip Data
                </button>
              </div>
              {showPreferencesModal && (
                <UserPreferencesModal
                  isOpen={showPreferencesModal}
                  onClose={() => setShowPreferencesModal(false)}
                  preferences={userPreferences}
                  setPreferences={setUserPreferences}
                />
             )}
             {enhancedPackingList?.weatherConsiderations && (
    <div className="weather-considerations">
      <h4>Packing adjusted for:</h4>
      <div className="weather-tags">
        {enhancedPackingList.weatherConsiderations.map((condition, index) => (
          <span key={index} className={`weather-tag ${condition}`}>
            {condition.charAt(0).toUpperCase() + condition.slice(1)}
          </span>
        ))}
      </div>
    </div>
  )}
              {showPackingList && packingList && (
            <div className="packing-list-section">
              <h3>Packing List for {packingList.destination}</h3>
              <div className="packing-meta">
                <span>Season: {packingList.season} ({packingList.temperature})</span>
                <span>Duration: {packingList.duration}</span>
              </div>
              
              <div className="packing-categories">
                {packingList.categories.map((category, index) => (
                  <div key={index} className="packing-category">
                    <h4>{category.name}</h4>
                    <ul>
                      {category.items.map((item, itemIndex) => (
                        <li key={itemIndex}>
                          <label>
                            <input type="checkbox" />
                            <span>{item}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              <button 
                className="close-packing-btn"
                onClick={() => setShowPackingList(false)}
              >
                Close Packing List
              </button>
            </div>
          )}
          {weightEstimate && (
  <div className="luggage-estimates">
    <h4>Luggage Estimates</h4>
    <div className="estimate-grid">
      <div className="estimate-card">
        <h5>Total Weight</h5>
        <p>{weightEstimate.total.toFixed(1)} kg</p>
        <small>{weightEstimate.total > 23 ? '⚠️ May exceed airline limits' : 'Within standard limits'}</small>
      </div>
      <div className="estimate-card">
        <h5>Volume</h5>
        <p>
          <span className="volume-badge small">{weightEstimate.volume.small} small</span>
          <span className="volume-badge medium">{weightEstimate.volume.medium} medium</span>
          <span className="volume-badge large">{weightEstimate.volume.large} large</span>
        </p>
      </div>
      <div className="estimate-card">
        <h5>Suggested Bags</h5>
        <p>{weightEstimate.bags}</p>
      </div>
    </div>
  </div>
)}
{checklistItems.length > 0 && (
    <div className="checklist-section">
      <div className="checklist-header">
        <h3>Packing Checklist</h3>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          <span className="progress-text">{progress}% Packed</span>
        </div>
      </div>
      
      <div className="checklist-categories">
        {Array.from(new Set(checklistItems.map(item => item.category))).map(category => (
          <div key={category} className="checklist-category">
            <h4>{category}</h4>
            <ul>
              {checklistItems
                .filter(item => item.category === category)
                .map(item => (
                  <li key={item.id} className={item.checked ? 'checked' : ''}>
                    <label>
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleChecklistItem(item.id)}
                      />
                      <span>{item.text}</span>
                    </label>
                    {item.custom && (
                      <button 
                        className="remove-item-btn"
                        onClick={() => removeCustomItem(item.id)}
                      >
                        ×
                      </button>
                    )}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="custom-item-form">
        <input
          type="text"
          value={newCustomItem}
          onChange={(e) => setNewCustomItem(e.target.value)}
          placeholder="Add custom item..."
        />
        <button onClick={addCustomItem}>Add</button>
      </div>
      
      <div className="checklist-actions">
        <button onClick={saveChecklist}>Save Checklist</button>
        <button onClick={loadChecklist}>Load Saved</button>
        <button onClick={() => window.print()}>Print Checklist</button>
      </div>
    </div>
  )}
  {tripData && (
    <>
    {costEstimate && (
    <div className="cost-estimate-section">
      <h3>Trip Cost Estimation</h3>
      
      <div className="cost-controls">
        <div className="form-group">
          <label>Budget Level:</label>
          <select 
            value={budgetPreference} 
            onChange={(e) => setBudgetPreference(e.target.value)}
          >
            <option value="budget">Budget</option>
            <option value="midrange">Mid-Range</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Travelers:</label>
          <input 
            type="number" 
            min="1" 
            value={travelersCount} 
            onChange={(e) => setTravelersCount(parseInt(e.target.value))}
          />
        </div>
      </div>
      
      <div className="transport-usage">
        <h4>Daily Transport Usage</h4>
        <div className="transport-inputs">
          <label>
            Metro rides:
            <input 
              type="number" 
              min="0" 
              value={dailyTransportUsage.metro}
              onChange={(e) => setDailyTransportUsage({
                ...dailyTransportUsage,
                metro: parseInt(e.target.value)
              })}
            />
          </label>
          <label>
            Taxi km:
            <input 
              type="number" 
              min="0" 
              value={dailyTransportUsage.taxi}
              onChange={(e) => setDailyTransportUsage({
                ...dailyTransportUsage,
                taxi: parseInt(e.target.value)
              })}
            />
          </label>
          <label>
            Intercity trips:
            <input 
              type="number" 
              min="0" 
              value={dailyTransportUsage.intercity}
              onChange={(e) => setDailyTransportUsage({
                ...dailyTransportUsage,
                intercity: parseInt(e.target.value)
              })}
            />
          </label>
        </div>
      </div>
      
      <div className="cost-summary">
        <div className="cost-category">
          <h4>Activities</h4>
          <p>{costEstimate.activities.total}{costEstimate.activities.currency} 
            <span>({costEstimate.activities.breakdown.length} activities)</span>
          </p>
        </div>
        
        <div className="cost-category">
          <h4>Meals ({costEstimate.meals.budgetLevel})</h4>
          <p>{costEstimate.meals.total}{costEstimate.meals.currency} 
            <span>(~{costEstimate.meals.perDay}{costEstimate.meals.currency}/day)</span>
          </p>
        </div>
        
        <div className="cost-category">
          <h4>Transportation</h4>
          <p>{costEstimate.transport.total}{costEstimate.transport.currency} 
            <span>(~{costEstimate.transport.daily}{costEstimate.transport.currency}/day)</span>
          </p>
        </div>
        
        <div className="total-cost">
          <h3>Estimated Total</h3>
          <p>{costEstimate.total}{costEstimate.currency}</p>
        </div>
      </div>
      
      <div className="cost-breakdown">
        <h4>Activity Breakdown</h4>
        <ul>
          {costEstimate.activities.breakdown.map((activity, index) => (
            <li key={index}>
              {activity.cost}{activity.currency} - {Object.keys(costDatabase.activities).find(key => 
                costDatabase.activities[key] === activity
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )}
  {dailyBudgets.length > 0 && (
    <div className="budget-tracker-section">
      <h3>Daily Budget Tracker</h3>
      
      <div className="add-expense-form">
        <h4>Add New Expense</h4>
        <div className="expense-form-grid">
          <div className="form-group">
            <label>Day</label>
            <select
              value={newExpense.day}
              onChange={(e) => setNewExpense({...newExpense, day: e.target.value})}
            >
              <option value="">Select day</option>
              {dailyBudgets.map(day => (
                <option key={day.dayNumber} value={day.dayNumber}>
                  Day {day.dayNumber} - {day.date}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Category</label>
            <select
              value={newExpense.category}
              onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
            >
              <option value="food">Food</option>
              <option value="transport">Transport</option>
              <option value="activities">Activities</option>
              <option value="shopping">Shopping</option>
              <option value="accommodation">Accommodation</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={newExpense.description}
              onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
              placeholder="What did you spend on?"
            />
          </div>
          
          <div className="form-group amount-group">
            <label>Amount</label>
            <div className="amount-input">
              <select
                value={newExpense.currency}
                onChange={(e) => setNewExpense({...newExpense, currency: e.target.value})}
              >
                <option value="USD">$</option>
                <option value="EUR">€</option>
                <option value="GBP">£</option>
                <option value="JPY">¥</option>
                {/* Add more currencies as needed */}
              </select>
              <input
                type="number"
                min="0"
                step="0.01"
                value={newExpense.amount}
                onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                placeholder="0.00"
              />
            </div>
          </div>
          
          <button 
            className="add-expense-btn"
            onClick={addExpense}
            disabled={!newExpense.day || !newExpense.description || !newExpense.amount}
          >
            Add Expense
          </button>
        </div>
      </div>
      
      <div className="daily-budget-cards">
        {dailyBudgets.map(day => (
          <div key={day.dayNumber} className={`budget-card ${day.spent > day.budget ? 'over-budget' : ''}`}>
            <div className="budget-card-header">
              <h4>Day {day.dayNumber}</h4>
              <span>{day.date}</span>
            </div>
            
            <div className="budget-progress">
              <div 
                className="progress-bar"
                style={{
                  width: `${Math.min(100, (day.spent / day.budget) * 100)}%`,
                  backgroundColor: day.spent > day.budget ? '#ff6b6b' : '#51cf66'
                }}
              ></div>
              <div className="progress-text">
                <span>{day.spent}{day.currency}</span>
                <span>{day.budget}{day.currency}</span>
              </div>
            </div>
            
            <div className="budget-summary">
              <div className="remaining-budget">
                {day.spent <= day.budget ? (
                  <span>Remaining: {day.budget - day.spent}{day.currency}</span>
                ) : (
                  <span className="over-budget-text">Over budget by: {day.spent - day.budget}{day.currency}</span>
                )}
              </div>
            </div>
            
            {expenses[day.dayNumber]?.length > 0 && (
              <div className="expense-list">
                <h5>Expenses</h5>
                <ul>
                  {expenses[day.dayNumber].map(expense => (
                    <li key={expense.id} className={`expense-item ${expense.category}`}>
                      <span className="expense-amount">{expense.amount}{expense.currency}</span>
                      <span className="expense-description">{expense.description}</span>
                      <span className="expense-category">{expense.category}</span>
                      <button 
                        className="delete-expense"
                        onClick={() => deleteExpense(day.dayNumber, expense.id)}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="expense-log-section">
    <div className="expense-log-header">
      <h3>Expense Log</h3>
    </div>
    
    <div className="expense-filters">
      <div className="form-group">
        <label>Day</label>
        <select
          value={filter.day}
          onChange={(e) => setFilter({...filter, day: e.target.value})}
        >
          <option value="all">All Days</option>
          {dailyBudgets.map(day => (
            <option key={day.dayNumber} value={day.dayNumber}>
              Day {day.dayNumber} - {day.date}
            </option>
          ))}
        </select>
      </div>
      
      <div className="form-group">
        <label>Category</label>
        <select
          value={filter.category}
          onChange={(e) => setFilter({...filter, category: e.target.value})}
        >
          <option value="all">All Categories</option>
          {expenseCategories.map(cat => (
            <option key={cat.name} value={cat.name.toLowerCase()}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
      </div>
      
      <div className="form-group">
        <label>Min Amount</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={filter.minAmount}
          onChange={(e) => setFilter({...filter, minAmount: e.target.value})}
          placeholder="Any"
        />
      </div>
      
      <div className="form-group">
        <label>Max Amount</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={filter.maxAmount}
          onChange={(e) => setFilter({...filter, maxAmount: e.target.value})}
          placeholder="Any"
        />
      </div>
    </div>
    </div>
    <div className="expense-list-container">
        <div className="expense-list-header">
          <span>Date</span>
          <span>Description</span>
          <span>Category</span>
          <span>Amount</span>
          <span>Actions</span>
        </div>
        <div className="expense-list-body">
          {filterExpenses(expenseLog).length > 0 ? (
            filterExpenses(expenseLog).map(expense => (
              <div key={expense.id} className="expense-row">
                <span className="expense-date">
                  Day {expense.dayNumber} - {expense.date}
                </span>
                <span className="expense-description">
                  {expense.description}
                </span>
                <span className="expense-category" style={{ color: getCategoryColor(expense.category) }}>
                  {getCategoryIcon(expense.category)} {expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}
                </span>
                <span className="expense-amount">
                  {expense.amount}{expense.currency}
                </span>
                <div className="expense-actions">
                  <button 
                    className="delete-btn"
                    onClick={() => deleteExpense(expense.dayNumber, expense.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-expenses">No expenses match your filters</div>
          )}
        </div>
      </div>
      </div>
  )}
  </>
  )}
      </div>
          )}
        </div>
      ) : (
      <>
      </>
      )
       }
     { !showRecommendations && viewMode === 'view' && (

        <div className="saved-itineraries">
          <h2>Saved Itineraries</h2>
          <button 
            className="back-to-create-btn"
            onClick={() => setViewMode('create')}
          >
            Back to Create New
          </button>
          
          {savedItineraries.length === 0 ? (
            <p>No saved itineraries yet.</p>
          ) : (
            <div className="itinerary-list">
              {savedItineraries.map((itinerary, index) => (
                <div key={index} className="saved-itinerary-card">
                  <h3>{itinerary.destination} ({itinerary.duration})</h3>
                  <p>{itinerary.summary}</p>
                  <div className="saved-itinerary-actions">
                    <button onClick={() => {
                      setItinerary(itinerary);
                      setViewMode('create');
                    }}>
                      View
                    </button>
                    <button onClick={() => editItinerary(index)}>
                      Edit
                    </button>
                    <button onClick={() => deleteItinerary(index)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
       { showRecommendations && viewMode === 'create' ? (
        <div className="planner-container">
          <div className="input-section">
            <div className="form-group">
              <label htmlFor="destination">Destination</label>
              <input
                type="text"
                id="destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where do you want to go?"
                list="popularDestinations"
              />
              <datalist id="popularDestinations">
                {popularDestinations.map((place, index) => (
                  <option key={index} value={place} />
                ))}
              </datalist>
            </div>

            <div className="date-group">
              <div className="form-group">
                <label htmlFor="startDate">Start Date</label>
                <input
                  type="date"
                  id="startDate"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="form-group">
                <label htmlFor="endDate">End Date</label>
                <input
                  type="date"
                  id="endDate"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate || new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Interests (Select at least one)</label>
              <div className="interests-container">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    className={`interest-btn ${interests.includes(interest) ? 'selected' : ''}`}
                    onClick={() => toggleInterest(interest)}
                    type="button"
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <button 
              className="generate-btn" 
              onClick={generateItinerary}
              disabled={isLoading}
            >
              {isLoading 
                ? 'Generating...' 
                : currentItineraryIndex !== null 
                  ? 'Update Itinerary' 
                  : 'Generate Itinerary'}
            </button>
          </div>

          {itinerary && (
            <div className="itinerary-section">
              <h2>Your {itinerary.duration} Itinerary for {itinerary.destination}</h2>
              <p className="itinerary-summary">{itinerary.summary}</p>
              <div className="optimization-note">
            <p>✨ Your daily routes have been optimized for minimal travel time between activities.</p>
          </div>
              <div className="daily-plans">
                {itinerary.dailyPlans.map((dayPlan,  dayIndex) => (
                  <div key={dayPlan.day} className="day-plan">
                    <div className="day-header">
                      <h3>Day {dayPlan.day} - {dayPlan.date}</h3>
                      <span className="interest-tag">{dayPlan.primaryInterest}</span>
                    </div>
                    <div className="activities-container">
                      {dayPlan.activities.map((activity, activityIndex) => (
                        renderActivityCard(activity, dayIndex, activityIndex, itinerary.destination)
                      ))}
                    </div>
                    <div className="route-summary">
                  <p>Estimated total travel time this day: {
                    dayPlan.activities.reduce((total, activity, idx) => 
                      total + (idx > 0 ? (activity.travelTime || 15) : 0), 0)
                  } minutes</p>
                </div>
                  </div>
                ))}
                {itinerary?.dailyPlans.map((dayPlan) => {
    const weather = weatherForecasts[dayPlan.date];
    
    return (
      <div key={dayPlan.day} className="day-plan">
        <div className="day-header">
          <div>
            <h3>Day {dayPlan.day} - {dayPlan.date}</h3>
            <span className="interest-tag">{dayPlan.primaryInterest}</span>
          </div>
          
          {weather ? (
            <div className="weather-summary">
              <div className="weather-icon">
                {weather.icon}
                <span>{weather.condition.replace('-', ' ')}</span>
              </div>
              <div className="weather-temp">
                <span className="high">{weather.high}°</span>
                <span className="low">{weather.low}°</span>
              </div>
            </div>
          ) : weatherLoading ? (
            <div className="weather-loading">Loading...</div>
          ) : null}
        </div>
        
        {weather && (
          <div className="weather-details">
            <div className="weather-detail">
              <span>Precipitation</span>
              <span>{weather.precipitation}%</span>
            </div>
            <div className="weather-detail">
              <span>Humidity</span>
              <span>{weather.humidity}%</span>
            </div>
            <div className="weather-detail">
              <span>Wind</span>
              <span>{weather.wind} km/h</span>
            </div>
          </div>
        )}
        
        {weather && weatherSuggestions[dayPlan.date]?.length > 0 && (
    <div className="weather-suggestions">
      <h4>Great for:</h4>
      <div className="suggestion-tags">
        {weatherSuggestions[dayPlan.date]
          .slice(0, 4) // Show top 4 suggestions
          .map((activity, index) => (
            <span key={index} className="suggestion-tag">
              {activity}
            </span>
          ))}
      </div>
    </div>
  )}
      </div>
    );
  })}
              </div>

              <div className="itinerary-actions">
                <button className="print-btn" onClick={() => window.print()}>
                  Print Itinerary
                </button>
                <button className="save-btn" onClick={saveItinerary}>
                  Save Itinerary
                </button>
                <button 
                  className="packing-list-btn"
                  onClick={generatePackingList}
                >
                   Generate Packing List
                </button>
                <button 
                  className="preferences-btn"
                  onClick={() => setShowPreferencesModal(true)}
                >
                  Personalize Packing Preferences
                </button>
                <button 
                  className="preferences-btn"
                  onClick={() => setTripData(!tripData)}
                >
                  Personalize Trip Data
                </button>
              </div>
              {showPreferencesModal && (
                <UserPreferencesModal
                  isOpen={showPreferencesModal}
                  onClose={() => setShowPreferencesModal(false)}
                  preferences={userPreferences}
                  setPreferences={setUserPreferences}
                />
             )}
             {enhancedPackingList?.weatherConsiderations && (
    <div className="weather-considerations">
      <h4>Packing adjusted for:</h4>
      <div className="weather-tags">
        {enhancedPackingList.weatherConsiderations.map((condition, index) => (
          <span key={index} className={`weather-tag ${condition}`}>
            {condition.charAt(0).toUpperCase() + condition.slice(1)}
          </span>
        ))}
      </div>
    </div>
  )}
              {showPackingList && packingList && (
            <div className="packing-list-section">
              <h3>Packing List for {packingList.destination}</h3>
              <div className="packing-meta">
                <span>Season: {packingList.season} ({packingList.temperature})</span>
                <span>Duration: {packingList.duration}</span>
              </div>
              
              <div className="packing-categories">
                {packingList.categories.map((category, index) => (
                  <div key={index} className="packing-category">
                    <h4>{category.name}</h4>
                    <ul>
                      {category.items.map((item, itemIndex) => (
                        <li key={itemIndex}>
                          <label>
                            <input type="checkbox" />
                            <span>{item}</span>
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              
              <button 
                className="close-packing-btn"
                onClick={() => setShowPackingList(false)}
              >
                Close Packing List
              </button>
            </div>
          )}
          {weightEstimate && (
  <div className="luggage-estimates">
    <h4>Luggage Estimates</h4>
    <div className="estimate-grid">
      <div className="estimate-card">
        <h5>Total Weight</h5>
        <p>{weightEstimate.total.toFixed(1)} kg</p>
        <small>{weightEstimate.total > 23 ? '⚠️ May exceed airline limits' : 'Within standard limits'}</small>
      </div>
      <div className="estimate-card">
        <h5>Volume</h5>
        <p>
          <span className="volume-badge small">{weightEstimate.volume.small} small</span>
          <span className="volume-badge medium">{weightEstimate.volume.medium} medium</span>
          <span className="volume-badge large">{weightEstimate.volume.large} large</span>
        </p>
      </div>
      <div className="estimate-card">
        <h5>Suggested Bags</h5>
        <p>{weightEstimate.bags}</p>
      </div>
    </div>
  </div>
)}
{checklistItems.length > 0 && (
    <div className="checklist-section">
      <div className="checklist-header">
        <h3>Packing Checklist</h3>
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
          <span className="progress-text">{progress}% Packed</span>
        </div>
      </div>
      
      <div className="checklist-categories">
        {Array.from(new Set(checklistItems.map(item => item.category))).map(category => (
          <div key={category} className="checklist-category">
            <h4>{category}</h4>
            <ul>
              {checklistItems
                .filter(item => item.category === category)
                .map(item => (
                  <li key={item.id} className={item.checked ? 'checked' : ''}>
                    <label>
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleChecklistItem(item.id)}
                      />
                      <span>{item.text}</span>
                    </label>
                    {item.custom && (
                      <button 
                        className="remove-item-btn"
                        onClick={() => removeCustomItem(item.id)}
                      >
                        ×
                      </button>
                    )}
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="custom-item-form">
        <input
          type="text"
          value={newCustomItem}
          onChange={(e) => setNewCustomItem(e.target.value)}
          placeholder="Add custom item..."
        />
        <button onClick={addCustomItem}>Add</button>
      </div>
      
      <div className="checklist-actions">
        <button onClick={saveChecklist}>Save Checklist</button>
        <button onClick={loadChecklist}>Load Saved</button>
        <button onClick={() => window.print()}>Print Checklist</button>
      </div>
    </div>
  )}
  {tripData && (
    <>
    {costEstimate && (
    <div className="cost-estimate-section">
      <h3>Trip Cost Estimation</h3>
      
      <div className="cost-controls">
        <div className="form-group">
          <label>Budget Level:</label>
          <select 
            value={budgetPreference} 
            onChange={(e) => setBudgetPreference(e.target.value)}
          >
            <option value="budget">Budget</option>
            <option value="midrange">Mid-Range</option>
            <option value="luxury">Luxury</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Travelers:</label>
          <input 
            type="number" 
            min="1" 
            value={travelersCount} 
            onChange={(e) => setTravelersCount(parseInt(e.target.value))}
          />
        </div>
      </div>
      
      <div className="transport-usage">
        <h4>Daily Transport Usage</h4>
        <div className="transport-inputs">
          <label>
            Metro rides:
            <input 
              type="number" 
              min="0" 
              value={dailyTransportUsage.metro}
              onChange={(e) => setDailyTransportUsage({
                ...dailyTransportUsage,
                metro: parseInt(e.target.value)
              })}
            />
          </label>
          <label>
            Taxi km:
            <input 
              type="number" 
              min="0" 
              value={dailyTransportUsage.taxi}
              onChange={(e) => setDailyTransportUsage({
                ...dailyTransportUsage,
                taxi: parseInt(e.target.value)
              })}
            />
          </label>
          <label>
            Intercity trips:
            <input 
              type="number" 
              min="0" 
              value={dailyTransportUsage.intercity}
              onChange={(e) => setDailyTransportUsage({
                ...dailyTransportUsage,
                intercity: parseInt(e.target.value)
              })}
            />
          </label>
        </div>
      </div>
      
      <div className="cost-summary">
        <div className="cost-category">
          <h4>Activities</h4>
          <p>{costEstimate.activities.total}{costEstimate.activities.currency} 
            <span>({costEstimate.activities.breakdown.length} activities)</span>
          </p>
        </div>
        
        <div className="cost-category">
          <h4>Meals ({costEstimate.meals.budgetLevel})</h4>
          <p>{costEstimate.meals.total}{costEstimate.meals.currency} 
            <span>(~{costEstimate.meals.perDay}{costEstimate.meals.currency}/day)</span>
          </p>
        </div>
        
        <div className="cost-category">
          <h4>Transportation</h4>
          <p>{costEstimate.transport.total}{costEstimate.transport.currency} 
            <span>(~{costEstimate.transport.daily}{costEstimate.transport.currency}/day)</span>
          </p>
        </div>
        
        <div className="total-cost">
          <h3>Estimated Total</h3>
          <p>{costEstimate.total}{costEstimate.currency}</p>
        </div>
      </div>
      
      <div className="cost-breakdown">
        <h4>Activity Breakdown</h4>
        <ul>
          {costEstimate.activities.breakdown.map((activity, index) => (
            <li key={index}>
              {activity.cost}{activity.currency} - {Object.keys(costDatabase.activities).find(key => 
                costDatabase.activities[key] === activity
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )}
  {dailyBudgets.length > 0 && (
    <div className="budget-tracker-section">
      <h3>Daily Budget Tracker</h3>
      
      <div className="add-expense-form">
        <h4>Add New Expense</h4>
        <div className="expense-form-grid">
          <div className="form-group">
            <label>Day</label>
            <select
              value={newExpense.day}
              onChange={(e) => setNewExpense({...newExpense, day: e.target.value})}
            >
              <option value="">Select day</option>
              {dailyBudgets.map(day => (
                <option key={day.dayNumber} value={day.dayNumber}>
                  Day {day.dayNumber} - {day.date}
                </option>
              ))}
            </select>
          </div>
          
          <div className="form-group">
            <label>Category</label>
            <select
              value={newExpense.category}
              onChange={(e) => setNewExpense({...newExpense, category: e.target.value})}
            >
              <option value="food">Food</option>
              <option value="transport">Transport</option>
              <option value="activities">Activities</option>
              <option value="shopping">Shopping</option>
              <option value="accommodation">Accommodation</option>
              <option value="other">Other</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              value={newExpense.description}
              onChange={(e) => setNewExpense({...newExpense, description: e.target.value})}
              placeholder="What did you spend on?"
            />
          </div>
          
          <div className="form-group amount-group">
            <label>Amount</label>
            <div className="amount-input">
              <select
                value={newExpense.currency}
                onChange={(e) => setNewExpense({...newExpense, currency: e.target.value})}
              >
                <option value="USD">$</option>
                <option value="EUR">€</option>
                <option value="GBP">£</option>
                <option value="JPY">¥</option>
                {/* Add more currencies as needed */}
              </select>
              <input
                type="number"
                min="0"
                step="0.01"
                value={newExpense.amount}
                onChange={(e) => setNewExpense({...newExpense, amount: e.target.value})}
                placeholder="0.00"
              />
            </div>
          </div>
          
          <button 
            className="add-expense-btn"
            onClick={addExpense}
            disabled={!newExpense.day || !newExpense.description || !newExpense.amount}
          >
            Add Expense
          </button>
        </div>
      </div>
      
      <div className="daily-budget-cards">
        {dailyBudgets.map(day => (
          <div key={day.dayNumber} className={`budget-card ${day.spent > day.budget ? 'over-budget' : ''}`}>
            <div className="budget-card-header">
              <h4>Day {day.dayNumber}</h4>
              <span>{day.date}</span>
            </div>
            
            <div className="budget-progress">
              <div 
                className="progress-bar"
                style={{
                  width: `${Math.min(100, (day.spent / day.budget) * 100)}%`,
                  backgroundColor: day.spent > day.budget ? '#ff6b6b' : '#51cf66'
                }}
              ></div>
              <div className="progress-text">
                <span>{day.spent}{day.currency}</span>
                <span>{day.budget}{day.currency}</span>
              </div>
            </div>
            
            <div className="budget-summary">
              <div className="remaining-budget">
                {day.spent <= day.budget ? (
                  <span>Remaining: {day.budget - day.spent}{day.currency}</span>
                ) : (
                  <span className="over-budget-text">Over budget by: {day.spent - day.budget}{day.currency}</span>
                )}
              </div>
            </div>
            
            {expenses[day.dayNumber]?.length > 0 && (
              <div className="expense-list">
                <h5>Expenses</h5>
                <ul>
                  {expenses[day.dayNumber].map(expense => (
                    <li key={expense.id} className={`expense-item ${expense.category}`}>
                      <span className="expense-amount">{expense.amount}{expense.currency}</span>
                      <span className="expense-description">{expense.description}</span>
                      <span className="expense-category">{expense.category}</span>
                      <button 
                        className="delete-expense"
                        onClick={() => deleteExpense(day.dayNumber, expense.id)}
                      >
                        ×
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="expense-log-section">
    <div className="expense-log-header">
      <h3>Expense Log</h3>
    </div>
    
    <div className="expense-filters">
      <div className="form-group">
        <label>Day</label>
        <select
          value={filter.day}
          onChange={(e) => setFilter({...filter, day: e.target.value})}
        >
          <option value="all">All Days</option>
          {dailyBudgets.map(day => (
            <option key={day.dayNumber} value={day.dayNumber}>
              Day {day.dayNumber} - {day.date}
            </option>
          ))}
        </select>
      </div>
      
      <div className="form-group">
        <label>Category</label>
        <select
          value={filter.category}
          onChange={(e) => setFilter({...filter, category: e.target.value})}
        >
          <option value="all">All Categories</option>
          {expenseCategories.map(cat => (
            <option key={cat.name} value={cat.name.toLowerCase()}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
      </div>
      
      <div className="form-group">
        <label>Min Amount</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={filter.minAmount}
          onChange={(e) => setFilter({...filter, minAmount: e.target.value})}
          placeholder="Any"
        />
      </div>
      
      <div className="form-group">
        <label>Max Amount</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={filter.maxAmount}
          onChange={(e) => setFilter({...filter, maxAmount: e.target.value})}
          placeholder="Any"
        />
      </div>
    </div>
    </div>
    <div className="expense-list-container">
        <div className="expense-list-header">
          <span>Date</span>
          <span>Description</span>
          <span>Category</span>
          <span>Amount</span>
          <span>Actions</span>
        </div>
        <div className="expense-list-body">
          {filterExpenses(expenseLog).length > 0 ? (
            filterExpenses(expenseLog).map(expense => (
              <div key={expense.id} className="expense-row">
                <span className="expense-date">
                  Day {expense.dayNumber} - {expense.date}
                </span>
                <span className="expense-description">
                  {expense.description}
                </span>
                <span className="expense-category" style={{ color: getCategoryColor(expense.category) }}>
                  {getCategoryIcon(expense.category)} {expense.category.charAt(0).toUpperCase() + expense.category.slice(1)}
                </span>
                <span className="expense-amount">
                  {expense.amount}{expense.currency}
                </span>
                <div className="expense-actions">
                  <button 
                    className="delete-btn"
                    onClick={() => deleteExpense(expense.dayNumber, expense.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-expenses">No expenses match your filters</div>
          )}
        </div>
      </div>
      </div>
  )}
  </>
  )}
      </div>
          )}
        </div>
      ) : (
      <>
      </>
      )
       }
      { showRecommendations && viewMode === 'view' && (

        <div className="saved-itineraries">
          <h2>Saved Itineraries</h2>
          <button 
            className="back-to-create-btn"
            onClick={() => setViewMode('create')}
          >
            Back to Create New
          </button>
          
          {savedItineraries.length === 0 ? (
            <p>No saved itineraries yet.</p>
          ) : (
            <div className="itinerary-list">
              {savedItineraries.map((itinerary, index) => (
                <div key={index} className="saved-itinerary-card">
                  <h3>{itinerary.destination} ({itinerary.duration})</h3>
                  <p>{itinerary.summary}</p>
                  <div className="saved-itinerary-actions">
                    <button onClick={() => {
                      setItinerary(itinerary);
                      setViewMode('create');
                    }}>
                      View
                    </button>
                    <button onClick={() => editItinerary(index)}>
                      Edit
                    </button>
                    <button onClick={() => deleteItinerary(index)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
