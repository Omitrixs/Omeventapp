import { SignUp } from '@clerk/nextjs';
import Link from 'next/link';

export default function SignUpPage() {
  if (!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY) {
    return (
      <section className="auth-page">
        <h1>Sign up is not configured</h1>
        <p>Add your Clerk publishable key to the environment before creating an account.</p>
        <Link href="/" className="auth-back-link">Return home</Link>
      </section>
    );
  }

  return <SignUp />;
}