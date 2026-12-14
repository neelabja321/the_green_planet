export const posts = [
  { id: 'post-001', slug: 'best-indoor-plants-for-beginners', title: 'Best Indoor Plants for Beginners', excerpt: 'A practical shortlist of forgiving plants and the simple habits that help them thrive.', category: 'Plant Selection', readTime: '6 min read', image: '/images/blog/indoor-beginners.webp', images: ['/images/blog/indoor-beginners.webp', '/images/blog/indoor-detail.webp'], content: [
    { heading: 'Begin with your light', text: 'Before choosing a plant, notice how sunlight moves through the room. Bright indirect light near a filtered window supports the widest range of indoor plants.' },
    { heading: 'Choose forgiving varieties', text: 'Snake plants, pothos, and rubber plants tolerate small changes in routine. Start with one or two plants and learn how their soil, leaves, and growth respond.' },
    { heading: 'Water by observation', text: 'A calendar is only a reminder to check. Touch the soil and consider the season before watering. Most beginner problems come from watering too often.' },
  ] },
  { id: 'post-002', slug: 'start-a-terrace-garden', title: 'How to Start a Terrace Garden', excerpt: 'Plan sunlight, weight, water, and plant groups before bringing your terrace to life.', category: 'Garden Planning', readTime: '8 min read', image: '/images/blog/terrace-guide.webp', images: ['/images/blog/terrace-guide.webp', '/images/blog/terrace-detail.webp'], content: [
    { heading: 'Map the conditions', text: 'Observe direct sun, wind, drainage points, and shaded corners. These conditions determine where herbs, vegetables, flowering plants, and seating can work.' },
    { heading: 'Build in stages', text: 'Begin with a manageable group of containers near a water source. Expand after you understand the terrace microclimate and your weekly care capacity.' },
    { heading: 'Group by care needs', text: 'Place plants with similar sunlight and watering preferences together. Grouping simplifies care and gives the terrace a more intentional visual rhythm.' },
  ] },
  { id: 'post-003', slug: 'right-plants-for-your-balcony', title: 'Choosing the Right Plants for Your Balcony', excerpt: 'Use direction, wind, and available space to build a balcony garden that lasts.', category: 'Plant Selection', readTime: '5 min read', image: '/images/blog/balcony-plants.webp', images: ['/images/blog/balcony-plants.webp'], content: [
    { heading: 'Direction changes everything', text: 'An east-facing balcony receives gentle morning light, while a west-facing balcony can become intensely warm. Choose plants for the actual hours of direct light.' },
    { heading: 'Think vertically', text: 'Wall planters, shelves, and climbers add layers without narrowing the walkway. Keep heavier pots low and secure hanging elements carefully.' },
  ] },
  { id: 'post-004', slug: 'fruit-plants-for-indian-homes', title: 'Fruit Plants Suitable for Indian Homes', excerpt: 'Explore citrus, guava, pomegranate, and other rewarding options for sunny spaces.', category: 'Edible Gardens', readTime: '7 min read', image: '/images/blog/fruit-plants.webp', images: ['/images/blog/fruit-plants.webp'], content: [
    { heading: 'Prioritise sunlight', text: 'Most fruiting plants need at least six hours of strong light. A sunny terrace, courtyard, or open balcony gives container fruit plants their best chance.' },
    { heading: 'Match the container', text: 'Fruit plants need stable containers with strong drainage and enough root volume. Ask about mature size before choosing a permanent pot.' },
  ] },
  { id: 'post-005', slug: 'essential-plant-care-tips', title: 'Essential Plant Care Tips', excerpt: 'A clear guide to light, water, soil, feeding, and regular plant observation.', category: 'Plant Care', readTime: '6 min read', image: '/images/blog/care-tips.webp', images: ['/images/blog/care-tips.webp'], content: [
    { heading: 'Read the leaves', text: 'Leaves record changes in light, water, humidity, and nutrition. Regular observation helps you respond before a small stress becomes a larger problem.' },
    { heading: 'Respect seasonal change', text: 'Plant growth and water use shift through the year. Adjust your care routine as temperature, monsoon humidity, and daylight change.' },
  ] },
  { id: 'post-006', slug: 'grow-vegetables-at-home', title: 'How to Grow Vegetables at Home', excerpt: 'Start a useful kitchen garden with seasonal crops, healthy soil, and steady sunlight.', category: 'Edible Gardens', readTime: '9 min read', image: '/images/blog/grow-vegetables.webp', images: ['/images/blog/grow-vegetables.webp'], content: [
    { heading: 'Start seasonally', text: 'Choose vegetables suited to the current temperatures in your region. Seasonal crops establish more easily and need fewer corrections.' },
    { heading: 'Build healthy soil', text: 'Use a light, draining potting mixture rich in organic matter. Container vegetables need regular nutrition because every harvest removes nutrients.' },
  ] },
]

export const getPostBySlug = (slug) => posts.find((post) => post.slug === slug)
