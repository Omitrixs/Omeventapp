import { NextRequest, NextResponse } from 'next/server';

import Booking from '@/database/booking.model';
import connectDB from '@/lib/mongodb';
import Event from '@/database/event.model';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const eventId = typeof body.eventId === 'string' ? body.eventId.trim() : '';

    if (!eventId || !email) {
      return NextResponse.json(
        { message: 'Event and email are required' },
        { status: 400 }
      );
    }

    await connectDB();
    const event = await Event.findById(eventId).select('_id');

    if (!event) {
      return NextResponse.json({ message: 'Event not found' }, { status: 404 });
    }

    await Booking.create({ eventId: event._id, email });

    return NextResponse.json(
      { message: 'Booking created successfully' },
      { status: 201 }
    );
  } catch (error) {
    if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
      return NextResponse.json(
        { message: 'This email has already been booked for this event' },
        { status: 409 }
      );
    }

    if (error instanceof Error && error.name === 'ValidationError') {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }

    console.error('POST /api/bookings failed:', error);
    return NextResponse.json(
      { message: 'Booking failed' },
      { status: 500 }
    );
  }
}