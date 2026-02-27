import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import { Product } from '@/models';
import { auth } from '@/auth';

// GET /api/products/[id] - PUBLIC
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    await dbConnect();
    try {
        const product = await Product.findById(id).select('-baseCost');
        if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });
        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json({ error: 'Invalid ID' }, { status: 400 });
    }
}

// PUT /api/products/[id] - PROTECTED
export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const session = await auth();
    if (!session || (session.user as any).role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    try {
        const body = await req.json();
        const product = await Product.findByIdAndUpdate(id, body, { new: true });
        return NextResponse.json(product);
    } catch (error) {
        return NextResponse.json({ error: 'Update failed' }, { status: 400 });
    }
}

// DELETE /api/products/[id] - PROTECTED
export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const session = await auth();
    if (!session || (session.user as any).role !== 'ADMIN') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    try {
        await Product.findByIdAndDelete(id);
        return NextResponse.json({ message: 'Deleted' });
    } catch (error) {
        return NextResponse.json({ error: 'Delete failed' }, { status: 400 });
    }
}
