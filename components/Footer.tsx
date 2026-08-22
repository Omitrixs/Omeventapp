import Image from "next/image";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            <Image src="/icons/logo.png" alt="DevEvent logo" width={28} height={28} />
            <span>DevEvent</span>
          </Link>
          <p>Find the rooms, people, and ideas shaping what developers build next.</p>
        </div>

        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/#events">Explore Events</Link>
          <Link href="/create-event">Create Event</Link>
          <Link href="/dashboard">Dashboard</Link>
        </nav>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} DevEvent</p>
        <p>Built for the developer community</p>
      </div>
    </footer>
  );
};

export default Footer;
