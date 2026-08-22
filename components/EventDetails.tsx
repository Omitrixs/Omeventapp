import { notFound } from "next/navigation";
import Image from "next/image";
import BookEvent from "@/components/BookEvent";
import Event from "@/database/event.model";
import connectDB from "@/lib/mongodb";
import events from "@/lib/constants";

type EventData = {
  _id?: unknown;
  description: string;
  image: string;
  overview: string;
  venue: string;
  date: string;
  time: string;
  location: string;
  mode: string;
  agenda: string[];
  audience: string;
  tags: string[];
  organizer: string;
};

const getLocalEvent = (slug: string): EventData | null => {
  const localEvent = events.find((item) => item.slug === slug);
  if (!localEvent) return null;

  return {
    ...localEvent,
    description: `${localEvent.title} brings developers together to learn, share ideas, and build what comes next.`,
    overview: `A focused developer event for the ${localEvent.title} community.`,
    venue: localEvent.location,
    mode: localEvent.location === "Online" ? "online" : "offline",
    audience: "Developers, engineers, and technology leaders",
    agenda: ["Opening keynote", "Community talks and workshops", "Networking and closing panel"],
    organizer: "DevEvent Community",
    tags: ["developer", "community", "technology"],
  };
};

const EventDetailItem = ({icon, alt, label}: {icon: string, alt: string, label: string}) => (
  <div className="flex flex-row gap-2 items-center">
    <Image src= {icon} alt={alt} width={17} height={17}/>
    <p>{label}</p>
  </div>
)

const EventAgenda = ({ agendaItems}: {agendaItems: string[]}) => (
  <div className= "agenda">
    <h2>Agenda</h2>
    <ul>
      {agendaItems.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>

  </div>
)

const EventTags = ({ tags }: {tags: string[]}) => (
  <div className="flex flex-row gap-1.5 flex-wrap">
    {tags.map((tag) => (
      <div className="pill" key={tag}>{tag}</div>
    ))}

  </div>
)

const EventDetails = async({params}: {params: Promise<{ slug: string}>} ) => {
  const {slug} = await params;
  const normalizedSlug = slug.trim().toLowerCase();
  let event = getLocalEvent(normalizedSlug);

  if (!event) {
    try {
      await connectDB();
      event = await Event.findOne({ slug: normalizedSlug }).lean() as EventData | null;
    } catch {
      event = null;
    }
  }

  if (!event) return notFound();

  const { _id, description, image, overview, date, time, location, mode, agenda, audience, tags, organizer } = event;
  const eventId = _id ? String(_id) : undefined;

  const bookings = 10;

  return (
    <section id="event">
      <div className="header">

        <h1>Event Description</h1>
        <p>{description}</p>

      </div>

      <div className="details">
        {/* left Side - Event Content */}
        <div className="content">
          <Image src={image} alt="Event Banner" width={800} height={800} className="banner"/>

          <section className="flex-col-gap-2">
            <h2>Overview</h2>
            <p>{overview}</p>

          </section>

          <section className="flex-col-gap-2">
            <h2>Event Details</h2>
            <EventDetailItem icon="/icons/calendar.svg" alt="calendar" label={date} />
            <EventDetailItem icon="/icons/clock.svg" alt="Clock" label={time} />
            <EventDetailItem icon="/icons/pin.svg" alt="Location" label={location} />
            <EventDetailItem icon="/icons/mode.svg" alt="Mode" label={mode} />
            <EventDetailItem icon="/icons/audience.svg" alt="Audience" label={audience} />

          </section>

          <EventAgenda agendaItems={agenda} />

          <section className="flex-col-gap-2">
            <h2>About the Organizer</h2>
            <p>{organizer}</p>
            <EventTags tags={tags} />

          </section>

        </div>

        {/* right Side - Booking Form */}
        <aside className="booking">
          <div className="signup-card">
            <h2>Book Your Spot</h2>
            {bookings > 0 ? (
              <p className="text-sm">
                Join {bookings} people who have already booked their spot!
              </p>
            ): (
              <p className="text-sm">
                Be the First to Book your spot!
              </p>
            )}
            <BookEvent eventId={eventId} />
          </div>
        </aside>

      </div>
    </section>
  )
}

export default EventDetails