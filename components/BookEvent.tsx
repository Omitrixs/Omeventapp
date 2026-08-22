'use client';

import { useState } from "react";


const BookEvent = ({ eventId }: { eventId?: string }) => {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ eventId, email }),
            });
            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Booking failed. Please try again.');
                return;
            }

            setSubmitted(true);
        } catch {
            setError('Booking failed. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    }

    if (!eventId) {
        return <p className="text-sm">Bookings will open when this event is published.</p>;
    }

  return (
    <div id="book-event">
        {submitted ? (
            <p className="text-sm">Thank you for signing up!</p>
        ): (
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email Address</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} id="email" placeholder="Enter Your Email Address" required />
                </div>
                {error && <p role="alert" className="text-sm">{error}</p>}
                <button type="submit" className="button-submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                </button>

            </form>
        )}
    </div>
  )
}

export default BookEvent