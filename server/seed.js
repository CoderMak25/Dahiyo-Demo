const mongoose = require('mongoose');
const Product = require('./models/Product');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/dahiyo';

const products = [
    {
        name: 'Classic Tart',
        price: '₹89',
        rating: 4.8,
        image: '/products/classic-tart.png',
        description: 'Pure white, tangy, and refreshing. Our signature classic frozen yogurt made with premium fresh milk.',
        features: ['100% Vegetarian', 'No Preservatives', 'Fresh Milk', 'Low Fat']
    },
    {
        name: 'Strawberry Swirl',
        price: '₹129',
        rating: 4.9,
        image: '/products/strawberry-swirl.png',
        description: 'Topped with fresh strawberries and sweet strawberry syrup. A fruity delight for strawberry lovers.',
        features: ['Real Fruit Extracts', '100% Vegetarian', 'Fresh Strawberries', 'Probiotic Rich']
    },
    {
        name: 'Chocolate Truffle',
        price: '₹149',
        rating: 5.0,
        image: '/products/chocolate-truffle.png',
        description: 'Rich dark chocolate hard-shell topping with chocolate truffle chunks. For the ultimate chocolate experience.',
        features: ['Premium Belgian Chocolate', '100% Vegetarian', 'No Preservatives', 'Indulgent']
    }
];

async function seedDatabase() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('✅ Connected to MongoDB');

        // Clear existing products
        await Product.deleteMany({});
        console.log('🗑️  Cleared existing products');

        // Insert new products
        const insertedProducts = await Product.insertMany(products);
        console.log(`🍦 Seeded ${insertedProducts.length} products:`);

        insertedProducts.forEach((product) => {
            console.log(`   - ${product.name} (${product.price})`);
        });

        console.log('\n✨ Database seeding completed successfully!');
    } catch (error) {
        console.error('❌ Error seeding database:', error.message);
    } finally {
        await mongoose.connection.close();
        console.log('📦 MongoDB connection closed');
        process.exit(0);
    }
}

seedDatabase();
