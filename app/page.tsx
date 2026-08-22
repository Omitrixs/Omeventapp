import EventCard from "@/components/EventCard"
import ExploreBtn from "@/components/ExploreBtn"
import events, { EventItem } from "@/lib/constants";
import Event from "@/database/event.model";
import connectDB from "@/lib/mongodb";

const Homepage = async() => {
  let featuredEvents: EventItem[] = events;

  try {
    await connectDB();
    const databaseEvents = await Event.find().sort({ createdAt: -1 }).lean();
    const localSlugs = new Set(events.map((event) => event.slug));
    featuredEvents = [
      ...events,
      ...databaseEvents.filter((event) => !localSlugs.has(event.slug)),
    ] as EventItem[];
  } catch {
    // Keep the local featured events visible when the database is unavailable.
  }


  return (
    <section>
      <h1 className='text-center'>Your Next Tech Breakthrough<br /> Starts Here.</h1>
      <p className='text-center mt-5'>Hackathons, Meetups, and Conferences, All in One Place</p>
      <ExploreBtn/>

      <div id="events" className="mt-20 space-y-7">
        <h3>Featured Events</h3>

        <ul className="events">
          {featuredEvents.map((event: EventItem) => (
            <li key={event.slug}>
              <EventCard {...event}/>
            </li>
          ))}

        </ul>
      </div>

    </section>
    
  )
}

export default Homepage