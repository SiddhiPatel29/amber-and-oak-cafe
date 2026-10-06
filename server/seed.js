// ==========================================================================
// SEED SCRIPT — run this ONCE (node seed.js) to load starter menu data
// into your database. Not part of the running server — a standalone,
// one-off utility script.
// ==========================================================================

require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');

const menuItems = [
    {
        name: 'Espresso', 
        price: 2.00, 
        category: 'coffee', 
        rating: 4.9,
        description: 'Rich, bold shot pulled from our house blend.',
        image: 'assets/espresso.webp'
    },
    {
        name: 'Cappuccino', 
        price: 2.00, 
        category: 'coffee', 
        rating: 4.9,
        description: 'Espresso, steamed milk and a cloud of foam.',
        image: 'assets/cappuccino.jpg'
    },
    {
        name: 'Latte', 
        price: 3.00, 
        category: 'coffee', 
        rating: 4.9,
        description: 'Smooth and creamy, finished with soft foam art.',
        image: 'assets/latte.webp'
    },
    {
        name: 'Mocha', 
        price: 3.00, 
        category: 'coffee', 
        rating: 4.9,
        description: 'Espresso meets dark chocolate and steamed milk.',
        image: 'assets/mocha.png'
    },
    {
        name: 'Cold Brew', 
        price: 2.00, 
        category: 'cold', 
        rating: 4.9,
        description: 'Steeped for eighteen hours, served over ice.',
        image: 'assets/cold-brew.jpg'
    },
    {
        name: 'Croissant', 
        price: 2.00, 
        category: 'desserts', 
        rating: 4.9,
        description: 'Buttery, flaky layers baked fresh every morning.',
        image: 'assets/croissant.jpg'
    },
    {
        name: 'Cheesecake', 
        price: 2.00, 
        category: 'desserts', 
        rating: 4.9,
        description: 'Classic New York style with a graham crust.',
        image: 'assets/cheesecake.jpg'
    },
    {
        name: 'Chocolate Muffin', 
        price: 3.00, 
        category: 'desserts', 
        rating: 4.9,
        description: 'Dense and fudgy, studded with dark chocolate.',
        image: 'assets/muffin.jpg'
    }
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected. Seeding...');

        await MenuItem.deleteMany(); // clear out old data so re-running this doesn't duplicate everything
        await MenuItem.insertMany(menuItems);

        console.log(`Done — inserted ${menuItems.length} menu items.`);
    } catch (error) {
        console.error('Seeding failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seed();