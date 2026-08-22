import { redirect } from 'next/navigation';

import DashboardEvents from '@/components/DashboardEvents';
import { Event } from '@/database';
import { getCurrentDatabaseUser } from '@/lib/auth';

export default async function DashboardPage() {
  const user = await getCurrentDatabaseUser();
  if (!user) redirect('/sign-in');

  const query = user.role === 'admin' ? {} : { createdBy: user.clerkId };
  const events = await Event.find(query).sort({ createdAt: -1 }).select('slug title location date').lean();

  return (
    <section className="dashboard">
      <div className="dashboard-header">
        <h1>{user.role === 'admin' ? 'Admin Dashboard' : 'Your Dashboard'}</h1>
        <p>{user.role === 'admin' ? 'Manage every published event.' : 'Manage the events you have created.'}</p>
      </div>
      <DashboardEvents events={events} isAdmin={user.role === 'admin'} />
    </section>
  );
}