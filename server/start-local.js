const { MongoMemoryServer } = require('mongodb-memory-server');
const mongoose = require('mongoose');
const { app } = require('./app');
const { seedData } = require('./seed');

const bootstrap = async () => {
    try {
        console.log('Initializing In-Memory Database...');
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        console.log(`MongoDB Memory Server started at: ${uri}`);

        // Connect to the in-memory database
        await mongoose.connect(uri);
        console.log('Mongoose Connected to Memory DB');

        // Seed the database
        console.log('Seeding data...');
        await seedData(null); // Pass null to skip re-connecting
        console.log('Data seeded successfully.');

        // Start Express Server
        const PORT = process.env.PORT || 5000;
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
            console.log('Creating a User for testing...');
            createTestUser();
        });

    } catch (err) {
        console.error('Failed to start in-memory server:', err);
        process.exit(1);
    }
};

const createTestUser = async () => {
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');
    try {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt);

        await User.create({
            email: 'demo@startup.com',
            password: hashedPassword,
            isVerified: true
        });
        console.log('Test User Created: demo@startup.com / password123');
    } catch (err) {
        console.error('Error creating test user:', err);
    }
}

bootstrap();
