'use client';

import { useState } from 'react';

type DashboardEvent = { slug: string; title: string; location: string; date: string };

export default function DashboardEvents({ events, isAdmin }: { events: DashboardEvent[]; isAdmin: boolean }) {
  const [visibleEvents, setVisibleEvents] = useState(events);
  const [error, setError] = useState('');

  const deleteEvent = async (slug: string) => {
    if (!window.confirm('Delete this event? This cannot be undone.')) return;
    setError('');
    const response = await fetch(`/api/events/${slug}`, { method: 'DELETE' });
    const data = await response.json();
    if (!response.ok) {
      setError(data.message || 'Event deletion failed.');
      return;
    }
    setVisibleEvents((current) => current.filter((event) => event.slug !== slug));
  };

  if (!visibleEvents.length) return <p className="text-light-100">No events to show yet.</p>;

  return (
    <div className="dashboard-events">
      {error && <p className="form-error" role="alert">{error}</p>}
      {visibleEvents.map((event) => (
        <article className="dashboard-event" key={event.slug}>
          <div>
            <h2>{event.title}</h2>
            <p>{event.location} · {event.date}</p>
          </div>
          {isAdmin && <button type="button" onClick={() => deleteEvent(event.slug)}>Delete</button>}
        </article>
      ))}
    </div>
  );
}