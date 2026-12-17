import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { updateGalleryItem, deleteGalleryItem } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { id } = await params;
    const body = await req.json();
    const updated = updateGalleryItem(id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Gallery item not found' }, { status: 404 });
    }
    revalidatePath('/');
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update gallery item' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { id } = await params;
    const success = deleteGalleryItem(id);
    if (!success) {
      return NextResponse.json({ error: 'Gallery item not found' }, { status: 404 });
    }
    revalidatePath('/');
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete gallery item' }, { status: 500 });
  }
}
