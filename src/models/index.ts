import mongoose, { Schema } from 'mongoose';

const UserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['ADMIN', 'SELLER'], default: 'SELLER' },
}, { timestamps: true });

const ProductSchema = new Schema({
    sku: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    storageType: { type: String, enum: ['Cold-Chain', 'Dry Storage'], required: true },
    baseCost: { type: Number, required: true },
    wholesalePrice: { type: Number, required: true },
    stockLevel: { type: Number, required: true },
}, { timestamps: true });

// Robust model initialization for Next.js 15
export const User = mongoose.models?.User || mongoose.model('User', UserSchema);
export const Product = mongoose.models?.Product || mongoose.model('Product', ProductSchema);
