// Generates product data dynamically to ensure every item has unique details and uses the existing images

const categoriesConfig = {
    'shirts': { count: 16, prefix: 'S', basePrice: 899, names: ['Checked Casual Shirt', 'Slim Fit Cotton Shirt', 'Denim Washed Shirt', 'Linen Blend Resort Shirt', 'Oxford Button Down', 'Flannel Plaid Shirt', 'Satin Party Shirt', 'Striped Formal Shirt'] },
    't-shirts': { count: 16, prefix: 'T', basePrice: 499, names: ['Oversized Graphic T-Shirt', 'Classic V-Neck Tee', 'Ribbed Muscle Fit', 'Vintage Wash Crewneck', 'Tie-Dye Summer Tee', 'Logo Print T-Shirt', 'Striped Polo Tee', 'Basic Solid Color Tee'] },
    'jackets': { count: 8, prefix: 'J', basePrice: 1599, names: ['Faux Leather Biker Jacket', 'Lightweight Windbreaker', 'Denim Trucker Jacket', 'Puffer Winter Jacket', 'Corduroy Overshirt', 'Bomber Aviator Jacket', 'Varsity Sports Jacket', 'Fleece Zip-Up'] },
    'bottoms': { count: 16, prefix: 'B', basePrice: 999, names: ['Baggy Fit Cargo Pants', 'Slim Fit Chinos', 'Distressed Denim Jeans', 'Athletic Joggers', 'Linen Summer Trousers', 'Straight Leg Jeans', 'Tailored Formal Pants', 'Corduroy Trousers'] },
    'coords': { count: 16, prefix: 'C', basePrice: 1299, names: ['Summer Linen Co-Ord Set', 'Monochrome Tracksuit', 'Resort Wear Matching Set', 'Velour Lounge Set', 'Neon Print Beach Co-Ord', 'Ribbed Knit Set', 'Utility Cargo Set', 'Tie-Dye Casual Co-Ord'] }
};

const adjectives = ['Premium', 'Essential', 'Classic', 'Modern', 'Urban', 'Streetwear', 'Vintage', 'Signature', 'Exclusive', 'Limited Edition', 'Everyday', 'Elevated'];
const colors = ['Black', 'White', 'Navy', 'Olive', 'Beige', 'Grey', 'Burgundy', 'Mustard', 'Dusty Pink', 'Teal', 'Charcoal', 'Rust'];

const products = [];

// Seeded random number generator for consistent properties
function mulberry32(a) {
    return function() {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
}

let idCounter = 1;

for (const [category, config] of Object.entries(categoriesConfig)) {
    for (let i = 1; i <= config.count; i++) {
        // Use a consistent seed for this item so it always has the same data
        const seed = category.charCodeAt(0) * 100 + i;
        const random = mulberry32(seed);
        
        const adj = adjectives[Math.floor(random() * adjectives.length)];
        const color = colors[Math.floor(random() * colors.length)];
        const baseName = config.names[Math.floor(random() * config.names.length)];
        
        const name = `${adj} ${color} ${baseName}`;
        
        // Randomize price slightly around basePrice
        const priceVariation = Math.floor(random() * 6) * 100 - 200; // -200 to +300
        const price = config.basePrice + priceVariation;
        const discountPercent = 20 + Math.floor(random() * 4) * 10; // 20, 30, 40, 50
        const originalPrice = Math.round(price / (1 - discountPercent/100));
        
        const rating = (3.5 + random() * 1.5).toFixed(1);
        const reviewCount = Math.floor(random() * 120) + 3;
        
        const isNewArrival = random() > 0.7;
        const isSeasonBest = random() > 0.7;

        products.push({
            id: `PROD-${idCounter++}`,
            name: name,
            category: category,
            price: price,
            originalPrice: originalPrice,
            discount: `${discountPercent}% OFF`,
            image: `../assets/${config.prefix}${i}.webp`,
            rating: rating,
            reviews: reviewCount,
            isNewArrival: isNewArrival,
            isSeasonBest: isSeasonBest,
            description: `Upgrade your wardrobe with our ${name}. Crafted from high-quality materials, this piece embodies the perfect blend of comfort and street-ready style. Designed for the modern trendsetter, it features a tailored fit that compliments any silhouette. Whether you're dressing up for a night out or keeping it casual, this is your new go-to essential. Pair it with your favorite accessories to complete the look.`
        });
    }
}

// Manually add the generic ones for main page if needed, or we just map them over.
// We will use these `products` to fill any grid.

window.productsData = products;
