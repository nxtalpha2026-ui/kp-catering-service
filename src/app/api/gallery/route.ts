import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getGallery, createGalleryItem } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const gallery = getGallery();
    return NextResponse.json(gallery);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch gallery' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.json();
    if (!body.image) {
      return NextResponse.json({ error: 'Image URL is required' }, { status: 400 });
    }
    const created = createGalleryItem(body);
    revalidatePath('/');
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create gallery item' }, { status: 500 });
  }
}
