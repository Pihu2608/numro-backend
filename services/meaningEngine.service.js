// services/meaningEngine.service.js

const meanings = {
  1: {
    title: "Leader Number",
    nature: "Leadership, confidence, independence",
    strengths: "Self motivated, authority, success chances",
    weaknesses: "Ego, impatience, anger",
    career: "Government, business, management, politics",
    relationship: "Control issues possible",
    luckyColor: "Orange, Gold, Red",
    luckyDay: "Sunday"
  },

  2: {
    title: "Moon Number",
    nature: "Emotional, cooperative, sensitive",
    strengths: "Peaceful, artistic, supportive",
    weaknesses: "Overthinking, mood swings",
    career: "Music, acting, design, public dealing",
    relationship: "Romantic nature, trust important",
    luckyColor: "White, Silver",
    luckyDay: "Monday"
  },

  3: {
    title: "Guru Number",
    nature: "Wisdom, growth, knowledge",
    strengths: "Lucky, learning, respect, expansion",
    weaknesses: "Over-confidence, laziness",
    career: "Teaching, consulting, law, finance, astrology",
    relationship: "Supportive but high expectations",
    luckyColor: "Yellow",
    luckyDay: "Thursday"
  },

  4: {
    title: "Rahu Number",
    nature: "Practical, different thinker, hardworking",
    strengths: "New ideas, technology, success after struggle",
    weaknesses: "Confusion, stress, sudden problems",
    career: "IT, engineering, research, trading",
    relationship: "Misunderstanding possible",
    luckyColor: "Blue, Grey",
    luckyDay: "Saturday"
  },

  5: {
    title: "Mercury Number",
    nature: "Smart, fast, communication expert",
    strengths: "Business mind, marketing, adaptability",
    weaknesses: "Instability, nervousness",
    career: "Business, sales, media, travel, trading",
    relationship: "Needs freedom",
    luckyColor: "Green",
    luckyDay: "Wednesday"
  },

  6: {
    title: "Venus Number",
    nature: "Luxury, love, beauty",
    strengths: "Attraction, comfort, creativity",
    weaknesses: "Over-attachment, laziness",
    career: "Fashion, hotel, interior, art, film",
    relationship: "Romantic, emotional",
    luckyColor: "Pink, Light Blue",
    luckyDay: "Friday"
  },

  7: {
    title: "Ketu Number",
    nature: "Spiritual, research, mysterious",
    strengths: "Deep thinking, intuition",
    weaknesses: "Isolation, confusion",
    career: "Research, astrology, healing, spiritual work",
    relationship: "Emotionally distant",
    luckyColor: "Smoke, light green",
    luckyDay: "Monday"
  },

  8: {
    title: "Saturn Number",
    nature: "Hard work, struggle, discipline",
    strengths: "Justice, stability, leadership after effort",
    weaknesses: "Delay, depression",
    career: "Law, iron, oil, real estate, labour work",
    relationship: "Serious, loyal but emotionally reserved",
    luckyColor: "Dark blue, black",
    luckyDay: "Saturday"
  },

  9: {
    title: "Mars Number",
    nature: "Energy, courage, action",
    strengths: "Power, bravery, leadership",
    weaknesses: "Anger, fights",
    career: "Army, police, sports, surgery, engineering",
    relationship: "Dominating, passionate",
    luckyColor: "Red",
    luckyDay: "Tuesday"
  }
};

exports.getMeaning = (number) => {
  return meanings[number] || null;
};
