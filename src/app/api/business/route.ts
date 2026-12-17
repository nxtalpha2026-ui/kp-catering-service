import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getBusinessInfo, updateBusinessInfo } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const info = getBusinessInfo();
    return NextResponse.json(info);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch business info' }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.json();
    const updated = updateBusinessInfo(body);
    revalidatePath('/');
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update business info' }, { status: 500 });
  }
}
