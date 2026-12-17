import { NextResponse } from 'next/server';
import { getEnquiries, createEnquiry } from '@/lib/db';
import { isAuthenticated } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    if (!(await isAuthenticated())) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const enquiries = getEnquiries();
    return NextResponse.json(enquiries);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch enquiries' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.name || !body.phone || !body.eventDate || !body.eventType) {
      return NextResponse.json(
        { error: 'Name, Phone, Event Date, and Event Type are required.' },
        { status: 400 }
      );
    }
    const newEnquiry = createEnquiry({
      name: body.name.trim(),
      phone: body.phone.trim(),
      email: body.email?.trim() || '',
      eventType: body.eventType,
      eventDate: body.eventDate,
      guestsCount: Number(body.guestsCount) || 100,
      message: body.message?.trim() || '',
      serviceRequested: body.serviceRequested || body.eventType,
      adminNotes: ''
    });

    return NextResponse.json(newEnquiry, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit enquiry' }, { status: 500 });
  }
}
