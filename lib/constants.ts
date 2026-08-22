export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string; // e.g., "2025-11-07"
  time: string; // e.g., "09:00 AM"
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Summit US 2025",
    slug: "react-summit-us-2025",
    location: "San Francisco, CA, USA",
    date: "2025-11-07",
    time: "09:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "KubeCon + CloudNativeCon Europe 2026",
    slug: "kubecon-cloudnativecon-eu-2026",
    location: "Vienna, Austria",
    date: "2026-03-18",
    time: "10:00 AM",
  },
  {
    image: "/images/event3.png",
    title: "AWS re:Invent 2025",
    slug: "aws-reinvent-2025",
    location: "Las Vegas, NV, USA",
    date: "2025-12-01",
    time: "08:30 AM",
  },
  {
    image: "/images/event4.png",
    title: "Next.js Conf 2025",
    slug: "nextjs-conf-2025",
    location: "Los Angeles, CA, USA (Hybrid)",
    date: "2025-11-12",
    time: "09:30 AM",
  },
  {
    image: "/images/event5.png",
    title: "Google Cloud Next 2026",
    slug: "google-cloud-next-2026",
    location: "San Jose, CA, USA",
    date: "2026-04-07",
    time: "09:00 AM",
  },
  {
    image: "/images/event6.png",
    title: "ETHGlobal Hackathon: Paris 2026",
    slug: "ethglobal-paris-2026",
    location: "Paris, France",
    date: "2026-07-10",
    time: "10:00 AM",
  },
  {
    image: "/images/event-full.png",
    title: "Open Source Summit North America 2026",
    slug: "oss-na-2026",
    location: "Vancouver, Canada",
    date: "2026-06-22",
    time: "09:00 AM",
  },
  {
    image: "/images/event1.png",
    title: "TypeScript Community Day 2026",
    slug: "typescript-community-day-2026",
    location: "Austin, TX, USA",
    date: "2026-08-15",
    time: "09:30 AM",
  },
  {
    image: "/images/event2.png",
    title: "Platform Engineering Summit 2026",
    slug: "platform-engineering-summit-2026",
    location: "Berlin, Germany",
    date: "2026-09-03",
    time: "10:00 AM",
  },
  {
    image: "/images/event3.png",
    title: "AI Builders Meetup",
    slug: "ai-builders-meetup",
    location: "New York, NY, USA",
    date: "2026-09-19",
    time: "06:00 PM",
  },
  {
    image: "/images/event4.png",
    title: "Frontend Futures Conference",
    slug: "frontend-futures-conference",
    location: "London, UK",
    date: "2026-10-08",
    time: "09:00 AM",
  },
  {
    image: "/images/event5.png",
    title: "Open Source Maintainers Meetup",
    slug: "open-source-maintainers-meetup",
    location: "Online",
    date: "2026-10-22",
    time: "04:00 PM",
  },
];

export default events;