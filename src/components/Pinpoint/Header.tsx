'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Wordmark } from './Wordmark'

export function PinpointHeader() {
  const [open, setOpen] = useState(false)
  return (
    <header className="pp-header" id="top">
      <a className="pp-skip" href="#main">
        Skip to content
      </a>
      <div className="pp-wrap header-inner">
        <Link href="/" aria-label="Pinpoint home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          aria-label="Main navigation"
          className={open ? 'pp-nav is-open' : 'pp-nav'}
        >
          {[
            ['Who we are', 'about'],
            ['What we do', 'services'],
            ['Our work', 'work'],
            ['Our approach', 'approach'],
          ].map(([label, id]) => (
            <a key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="/#contact" onClick={() => setOpen(false)}>
            Let’s talk <ArrowUpRight size={17} />
          </a>
        </nav>
      </div>
    </header>
  )
}
