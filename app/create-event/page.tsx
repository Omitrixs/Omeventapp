"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const CreateEventPage = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (formEvent: FormEvent<HTMLFormElement>) => {
    formEvent.preventDefault();
    setError("");
    setIsSubmitting(true);

    const form = new FormData(formEvent.currentTarget);
    const tags = String(form.get("tags") || "").split(",").map((tag) => tag.trim()).filter(Boolean);
    const agenda = String(form.get("agenda") || "").split(",").map((item) => item.trim()).filter(Boolean);

    if (!tags.length || !agenda.length) {
      setError("Add at least one tag and one agenda item.");
      setIsSubmitting(false);
      return;
    }

    form.set("tags", JSON.stringify(tags));
    form.set("agenda", JSON.stringify(agenda));

    try {
      const response = await fetch("/api/events", { method: "POST", body: form });
      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Event creation failed. Please check your details.");
        return;
      }

      router.push(`/events/${data.event.slug}`);
      router.refresh();
    } catch {
      setError("Event creation failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="create-event">
      <div className="create-event-header">
        <h1>Create an Event</h1>
        <p>Share a developer event with the community.</p>
      </div>

      <form className="create-event-form" onSubmit={handleSubmit}>
        <label>
          Event title
          <input name="title" required maxLength={100} placeholder="React Community Meetup" />
        </label>
        <label>
          Short description
          <textarea name="description" required maxLength={1000} placeholder="What should developers know about this event?" />
        </label>
        <label>
          Overview
          <textarea name="overview" required maxLength={500} placeholder="A quick overview of the experience." />
        </label>
        <div className="create-event-grid">
          <label>
            Venue
            <input name="venue" required placeholder="Tech Hub Auditorium" />
          </label>
          <label>
            Location
            <input name="location" required placeholder="San Francisco, CA or Online" />
          </label>
          <label>
            Date
            <input name="date" type="date" required />
          </label>
          <label>
            Time
            <input name="time" type="time" required />
          </label>
          <label>
            Mode
            <select name="mode" defaultValue="offline">
              <option value="offline">Offline</option>
              <option value="online">Online</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </label>
          <label>
            Audience
            <input name="audience" required placeholder="Frontend developers" />
          </label>
        </div>
        <label>
          Organizer
          <input name="organizer" required placeholder="DevEvent Community" />
        </label>
        <label>
          Tags
          <input name="tags" required placeholder="react, frontend, meetup" />
        </label>
        <label>
          Agenda items
          <textarea name="agenda" required placeholder="Opening keynote, Workshop, Networking" />
        </label>
        <label>
          Event image
          <input name="image" type="file" accept="image/png,image/jpeg,image/webp" required />
        </label>

        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Publishing..." : "Publish Event"}
        </button>
      </form>
    </section>
  );
};

export default CreateEventPage;