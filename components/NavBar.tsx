import Link from "next/link"
import Image from "next/image"
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs"

const NavBar = () => {
  const clerkConfigured = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

  return (
    <header>
        <nav>
            <Link href='/' className="logo">
            <Image src="/icons/logo.png" alt="logo" width={24} height={24}></Image>
            <p>DevEvent</p>
            </Link>

            <ul>
                <Link href="/">Home</Link>
                <Link href="/#events">Events</Link>
                <Link href="/create-event">Create Event</Link>
                {clerkConfigured ? (
                  <>
                    <Show when="signed-in">
                      <Link href="/dashboard">Dashboard</Link>
                      <UserButton />
                    </Show>
                    <Show when="signed-out">
                      <SignInButton mode="modal">Sign In</SignInButton>
                      <SignUpButton mode="modal">Sign Up</SignUpButton>
                    </Show>
                  </>
                ) : (
                  <Link href="/sign-in">Sign In</Link>
                )}
            </ul>
        </nav>
    </header>
  )
}

export default NavBar