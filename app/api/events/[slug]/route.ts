import { NextRequest, NextResponse } from 'next/server';

import connectDB from '@/lib/mongodb';
import Event from '@/database/event.model';
import Booking from '@/database/booking.model';
import events from '@/lib/constants';
import { getCurrentDatabaseUser } from '@/lib/auth';

// Define route params type for type safety
type RouteParams = {
  params: Promise<{
    slug: string;
  }>;
};

/**
 * GET /api/events/[slug]
 * Fetches a single events by its slug
 */
export async function GET(
  req: NextRequest,
  { params }: RouteParams
): Promise<NextResponse> {
  try {
    // Await and extract slug from params
    const { slug } = await params;

    // Validate slug parameter
    if (!slug || typeof slug !== 'string' || slug.trim() === '') {
      return NextResponse.json(
        { message: 'Invalid or missing slug parameter' },
        { status: 400 }
      );
    }

    // Sanitize slug (remove any potential malicious input)
    const sanitizedSlug = slug.trim().toLowerCase();

    const localEvent = events.find((item) => item.slug === sanitizedSlug);

    if (localEvent) {
      return NextResponse.json(
        {
          message: 'Featured event fetched successfully',
          event: {
            ...localEvent,
            description: `${localEvent.title} brings developers together to learn, share ideas, and build what comes next.`,
            overview: `A focused developer event for the ${localEvent.title} community.`,
            venue: localEvent.location,
            mode: localEvent.location === 'Online' ? 'online' : 'offline',
            audience: 'Developers, engineers, and technology leaders',
            agenda: ['Opening keynote', 'Community talks and workshops', 'Networking and closing panel'],
            organizer: 'DevEvent Community',
            tags: ['developer', 'community', 'technology'],
          },
        },
        { status: 200 }
      );
    }

    await connectDB();

    // Query events by slug
    const event = await Event.findOne({ slug: sanitizedSlug }).lean();

    // Handle events not found
    if (!event) {
      return NextResponse.json(
        { message: `Event with slug '${sanitizedSlug}' not found` },
        { status: 404 }
      );
    }

    // Return successful response with events data
    return NextResponse.json(
      { message: 'Event fetched successfully', event },
      { status: 200 }
    );
  } catch (error) {
    // Log error for debugging (only in development)
    if (process.env.NODE_ENV === 'development') {
      console.error('Error fetching events by slug:', error);
    }

    // Handle specific error types
    if (error instanceof Error) {
      // Handle database connection errors
      if (error.message.includes('MONGODB_URI')) {
        return NextResponse.json(
          { message: 'Database configuration error' },
          { status: 500 }
        );
      }

      // Return generic error with error message
        return NextResponse.json({ message: 'Failed to fetch event' }, { status: 500 });
    }

    // Handle unknown errors
    return NextResponse.json(
      { message: 'An unexpected error occurred' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: RouteParams
): Promise<NextResponse> {
  try {
    const user = await getCurrentDatabaseUser();
    if (!user) return NextResponse.json({ message: 'Sign in required' }, { status: 401 });
    if (user.role !== 'admin') return NextResponse.json({ message: 'Admin access required' }, { status: 403 });

    const { slug } = await params;
    const event = await Event.findOneAndDelete({ slug: slug.trim().toLowerCase() });
    if (!event) return NextResponse.json({ message: 'Event not found' }, { status: 404 });

    await Booking.deleteMany({ eventId: event._id });
    return NextResponse.json({ message: 'Event deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('DELETE /api/events/[slug] failed:', error);
    return NextResponse.json({ message: 'Event deletion failed' }, { status: 500 });
  }
}