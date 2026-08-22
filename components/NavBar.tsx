import Link from "next/link"
import Image from "next/image"

const NavBar = () => {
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
              <Link href="/sign-in">Sign In</Link>
            </ul>
        </nav>
    </header>
  )
}

export default NavBar