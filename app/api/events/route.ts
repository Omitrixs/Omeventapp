import {NextRequest, NextResponse} from "next/server";
import { v2 as cloudinary } from 'cloudinary';

import connectDB from "@/lib/mongodb";
import Event from '@/database/event.model';
import { getCurrentDatabaseUser } from '@/lib/auth';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const requiredFields = ['title', 'description', 'overview', 'venue', 'location', 'date', 'time', 'mode', 'audience', 'organizer'];
        const event = Object.fromEntries(requiredFields.map((field) => [field, formData.get(field)]));
        const missingField = requiredFields.find((field) => typeof event[field] !== 'string' || !event[field]?.trim());
        const file = formData.get('image');

        if (missingField) return NextResponse.json({ message: `${missingField} is required` }, { status: 400 });
        if (!(file instanceof File) || !file.size) return NextResponse.json({ message: 'Image file is required' }, { status: 400 });
        if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return NextResponse.json({ message: 'Image must be PNG, JPEG, or WebP' }, { status: 400 });
        if (file.size > 5 * 1024 * 1024) return NextResponse.json({ message: 'Image must be smaller than 5MB' }, { status: 400 });

        let tags: string[];
        let agenda: string[];
        try {
            tags = JSON.parse(String(formData.get('tags')));
            agenda = JSON.parse(String(formData.get('agenda')));
        } catch {
            return NextResponse.json({ message: 'Tags and agenda must be valid lists' }, { status: 400 });
        }

        if (!Array.isArray(tags) || !tags.length || !tags.every((tag) => typeof tag === 'string' && tag.trim())) {
            return NextResponse.json({ message: 'At least one valid tag is required' }, { status: 400 });
        }
        if (!Array.isArray(agenda) || !agenda.length || !agenda.every((item) => typeof item === 'string' && item.trim())) {
            return NextResponse.json({ message: 'At least one valid agenda item is required' }, { status: 400 });
        }

        const databaseUser = await getCurrentDatabaseUser();
        if (!databaseUser) return NextResponse.json({ message: 'Sign in required' }, { status: 401 });

        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        const uploadResult = await new Promise((resolve, reject) => {
            cloudinary.uploader.upload_stream({ resource_type: 'image', folder: 'DevEvent' }, (error, results) => {
                if(error) return reject(error);

                resolve(results);
            }).end(buffer);
        });

        const image = (uploadResult as { secure_url: string }).secure_url;

        const createdEvent = await Event.create({
            ...event,
            image,
            tags: tags,
            agenda: agenda,
            createdBy: databaseUser.clerkId,
        });

        return NextResponse.json({ message: 'Event created successfully', event: createdEvent }, { status: 201 });
    } catch (e) {
        if (e && typeof e === 'object' && 'code' in e && e.code === 11000) {
            return NextResponse.json({ message: 'An event with this title already exists' }, { status: 409 });
        }
        if (e instanceof Error && e.name === 'ValidationError') {
            return NextResponse.json({ message: e.message }, { status: 400 });
        }
        console.error(e);
        return NextResponse.json({ message: 'Event creation failed' }, { status: 500 });
    }
}

export async function GET() {
    try {
        await connectDB();
        const events = await Event.find()
            .sort({ createdAt: -1 })
            .select('title slug image location date time');
        return NextResponse.json({ message: 'Events fetched successfully', events }, { status: 200 });
    } catch (e) {
        console.error('GET /api/events failed:', e);
        return NextResponse.json({ message: 'Event fetching failed' }, { status: 500 });
    }
}