import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Product } from '@/models';
import { auth } from '@/auth';

// GET /api/products - PUBLIC - Catalog for public website
export async function GET() {
    await dbConnect();
    try {
        const products = await Product.find({}).select('-baseCost'); // Hide costs from public
        return NextResponse.json(products);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }
}

// POST /api/products - PROTECTED - Create product
export async function POST(req: Request) {
    const session = await auth();

    if (!session || (session.user as any).role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    try {
        const body = await req.json();
        const product = await Product.create(body);
        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to create product' }, { status: 400 });
    }
}
