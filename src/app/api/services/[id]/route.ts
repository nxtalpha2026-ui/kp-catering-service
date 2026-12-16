import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { updateService, deleteService } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  try {
    if (!isAuthenticated()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.json();
    const updated = updateService(params.id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }
    revalidatePath('/');
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update service' }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    if (!isAuthenticated()) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const success = deleteService(params.id);
    if (!success) {
      return NextResponse.json({ error: 'Service not found' }, { status: 404 });
    }
    revalidatePath('/');
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete service' }, { status: 500 });
  }
}
