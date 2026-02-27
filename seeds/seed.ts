import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { User, Product } from '../src/models';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../.env.local') });

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/jp-distribution';

async function seed() {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(MONGODB_URI);

        // Clear existing data
        await User.deleteMany({});
        await Product.deleteMany({});

        console.log('Seeding Users...');
        const hashedPassword = await bcrypt.hash('admin123', 10);

        await User.create({
            name: 'Admin User',
            email: 'admin@jp-dist.com',
            password: hashedPassword,
            role: 'ADMIN',
        });

        console.log('Seeding Products...');
        await Product.create([
            {
                sku: "JP-GLO-001",
                name: "Premium Solar Panels",
                category: "Energy",
                storageType: "Dry Storage",
                baseCost: 120,
                wholesalePrice: 180,
                stockLevel: 15,
            },
            {
                sku: "JP-GLO-002",
                name: "Iced Coffee Brew (12pk)",
                category: "Beverages",
                storageType: "Cold-Chain",
                baseCost: 12,
                wholesalePrice: 24,
                stockLevel: 420,
            }
        ]);

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
