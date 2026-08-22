import { SignIn } from '@clerk/nextjs';
import Link from 'next/link';

export default function SignInPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <section className="auth-page">
        <h1>Sign in is not configured</h1>
        <p>Add your Clerk publishable key to the environment before signing in.</p>
        <Link href="/" className="auth-back-link">Return home</Link>
      </section>
    );
  }

  return <SignIn />;
}