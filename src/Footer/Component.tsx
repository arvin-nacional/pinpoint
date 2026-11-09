import Link from 'next/link'
import { Wordmark } from '@/components/Pinpoint/Wordmark'
export function Footer() {
  return (
    <footer className="pp-footer">
      <div className="pp-wrap footer-top">
        <Link href="/" aria-label="Pinpoint home">
          <Wordmark />
        </Link>
        <p>
          Strategic communication.
          <br />
          Creative transformation.
        </p>
        <a href="/#contact">Let’s make a difference ↗</a>
      </div>
      <div className="pp-wrap footer-bottom">
        <span>© {new Date().getFullYear()} Pinpoint. All rights reserved.</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
