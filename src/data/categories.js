export const categories = [
  { id: 'indoor', name: 'Indoor Plants', description: 'Sculptural greens selected to bring calm and character indoors.', image: '/images/categories/indoor.webp' },
  { id: 'outdoor', name: 'Outdoor Plants', description: 'Resilient varieties that turn open spaces into living landscapes.', image: '/images/categories/outdoor.webp' },
  { id: 'flowering', name: 'Flowering Plants', description: 'Seasonal and perennial blooms for vivid, joyful gardens.', image: '/images/categories/flowering.webp' },
  { id: 'fruit', name: 'Fruit Plants', description: 'Rewarding edible plants suited to Indian homes and climates.', image: '/images/categories/fruit.webp' },
  { id: 'vegetables', name: 'Vegetable Plants', description: 'Grow fresh, everyday produce in your own sunny corner.', image: '/images/categories/vegetables.webp' },
  { id: 'terrace', name: 'Terrace Gardening', description: 'Space-smart plants for abundant gardens above the city.', image: '/images/categories/terrace.webp' },
  { id: 'ornamental', name: 'Ornamental Plants', description: 'Distinctive foliage and forms chosen for visual impact.', image: '/images/categories/ornamental.webp' },
  { id: 'rare-exotic', name: 'Rare & Exotic Plants', description: 'Uncommon botanical finds for curious plant collectors.', image: '/images/categories/rare.webp' },
]

export const getCategory = (id) => categories.find((category) => category.id === id)
