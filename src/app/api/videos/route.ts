import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { getVideos, createVideoItem } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const videos = getVideos();
    return NextResponse.json(videos);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch videos' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.json();
    if (!body.videoUrl || !body.title) {
      return NextResponse.json({ error: 'Title and Video URL are required' }, { status: 400 });
    }
    const created = createVideoItem(body);
    revalidatePath('/');
    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create video item' }, { status: 500 });
  }
}
