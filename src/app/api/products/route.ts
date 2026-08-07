import { NextResponse } from 'next/server';
import { z } from 'zod';
import { defaultProducts } from '@/lib/site';
import type { Product } from '@/types';

const productSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(2),
  description: z.string().min(8),
  price: z.number().min(0),
  category: z.enum(['Clothing', 'Electronics', 'Home Products', 'Beauty & Personal Care']),
  image: z.string().min(1),
  featured: z.boolean().optional(),
});

let products: Product[] = [...defaultProducts];

export async function GET() {
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = productSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid product payload.' }, { status: 400 });
    }

    const product = { ...parsed.data, id: parsed.data.id ?? `prod-${Date.now()}` } as Product;
    products = [product, ...products];
    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create product.' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Missing product id.' }, { status: 400 });
    }

    products = products.filter((product) => product.id !== id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete product.' }, { status: 500 });
  }
}
