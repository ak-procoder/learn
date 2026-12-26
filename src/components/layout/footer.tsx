import Link from "next/link";
import { Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <strong>ProCoder Learning</strong>
        <p>Open technical learning, designed for focus.</p>
      </div>
      <nav aria-label="Footer navigation">
        <Link href="/courses">Courses</Link>
        <Link href="/about">About</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/terms">Terms</Link>
        <a
          href="https://github.com/ak-procoder/learn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={15} aria-hidden="true" />
          GitHub
        </a>
      </nav>
      <small>© {new Date().getFullYear()} ProCoder</small>
    </footer>
  );
}
