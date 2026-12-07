'use client'

import Image from 'next/image'
import { useRef, useState, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  Download,
  Plus,
  X,
} from 'lucide-react'
import { process, projects, services } from './content'

export function PinpointHome() {
  const [activeService, setActiveService] = useState<number | null>(0)
  const [filter, setFilter] = useState('All work')
  const [briefReady, setBriefReady] = useState(false)
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const visibleProjects =
    filter === 'All work'
      ? projects
      : projects.filter((p) =>
          filter === 'Brand strategy'
            ? ['Brand transformation', 'Brand refresh'].includes(p.category)
            : ['Brand identity', 'Website design', 'Brand guidelines'].includes(p.category),
        )

  function downloadBrief(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const brief = `PINPOINT — PROJECT BRIEF\n\nName: ${data.get('name')}\nEmail: ${data.get('email')}\nOrganization: ${data.get('organization') || 'Not provided'}\nService: ${data.get('service')}\n\nThe challenge\n${data.get('challenge')}\n\nPrepared for a conversation with Pinpoint. This brief has not been sent.\n`
    const url = URL.createObjectURL(new Blob([brief], { type: 'text/plain;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = 'pinpoint-project-brief.txt'
    anchor.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setBriefReady(true)
  }

  return (
    <main id="main" className="pp-home">
      <section className="pp-hero" aria-labelledby="hero-title">
        <div className="hero-photo">
          <Image
            src="/brand/hero.webp"
            alt="A woman looking ahead with confidence against a city backdrop"
            fill
            priority
            sizes="(max-width: 760px) 100vw, 65vw"
          />
        </div>
        <div className="hero-grid" aria-hidden="true" />
        <div className="pp-wrap hero-content">
          <p className="eyebrow">
            <span className="status-dot" /> INSIGHT. IDEAS. IMPACT.
          </p>
          <h1 id="hero-title">
            Strategic
            <br />
            communication<span className="coral">.</span>
            <br />
            <span className="lime">
              Creative
              <br />
              transformation.
            </span>
          </h1>
          <p className="hero-description">
            We make communication matter.
            <br />
            For your brand. Your people. Your next chapter.
          </p>
          <a className="pp-button lime-button" href="#work">
            Discover our work <ArrowUpRight size={19} />
          </a>
        </div>
        <svg className="hero-ribbon" viewBox="0 0 650 330" fill="none" aria-hidden="true">
          <path
            d="M-40 340C105 55 295 30 370 185C416 282 410 315 470 244L690-20"
            stroke="currentColor"
            strokeWidth="24"
          />
        </svg>
        <div className="pp-wrap hero-bottom">
          <span>STRATEGY MEETS CREATIVITY. CHANGE BEGINS.</span>
          <a href="#about" aria-label="Explore who we are">
            <ArrowDown size={18} />
          </a>
        </div>
      </section>
      <div className="pp-belief-strip" aria-label="Our belief">
        <span>Shapes perception</span>
        <span className="strip-star">✳</span>
        <span>Influences behavior</span>
        <span className="strip-star">✳</span>
        <span>Inspires action</span>
        <ArrowUpRight aria-hidden="true" />
      </div>
      <section className="pp-section pp-about pp-wrap" id="about">
        <div className="section-label">
          <span>01 / WHO WE ARE</span>
          <ArrowDownRight size={22} />
        </div>
        <div className="about-content">
          <h2>
            A communication
            <br />& creative <span className="coral">powerhouse.</span>
          </h2>
          <div className="about-copy">
            <p>
              We turn insights into strategies, ideas into experiences, and messages into real
              change.
            </p>
            <p>
              We believe communication moves people. By bringing strategic thinking and creative
              expression together, we help brands shape perception, influence behavior and inspire
              action.
            </p>
          </div>
          <a className="text-link" href="#approach">
            Get to know our approach <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
      <section className="pp-services" id="services">
        <div className="pp-wrap pp-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / WHAT WE DO</p>
              <h2>
                Different disciplines.
                <br />
                <span className="muted-heading">One connected vision.</span>
              </h2>
            </div>
            <p>
              Strategy to expression.
              <br />
              An integrated communication portfolio,
              <br />
              built around your challenge.
            </p>
          </div>
          <div className="service-list">
            {services.map((service, index) => (
              <div
                className={`service-item ${activeService === index ? 'active' : ''}`}
                key={service.title}
              >
                <h3>
                  <button
                    aria-expanded={activeService === index}
                    aria-controls={`service-${index}`}
                    onClick={() => setActiveService(activeService === index ? null : index)}
                  >
                    <span className="service-number">0{index + 1}</span>
                    <span>{service.title}</span>
                    <Plus className="service-plus" size={24} />
                  </button>
                </h3>
                <div
                  id={`service-${index}`}
                  hidden={activeService !== index}
                  className="service-detail"
                >
                  <div>
                    <h4>{service.promise}</h4>
                    <p>{service.description}</p>
                    <a className="text-link" href="#contact">
                      Let’s explore the possibilities <ArrowUpRight size={16} />
                    </a>
                  </div>
                  <ul>
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="pp-work pp-section pp-wrap" id="work">
        <div className="section-heading">
          <div>
            <p className="eyebrow">03 / SELECTED WORK</p>
            <h2>
              Good thinking.
              <br />
              <span className="coral">Meaningful change.</span>
            </h2>
          </div>
          <p>
            Different challenges. Distinctive stories.
            <br />A shared focus on moving people.
          </p>
        </div>
        <div className="work-filters" role="group" aria-label="Filter selected work">
          {['All work', 'Brand strategy', 'Identity & design'].map((item) => (
            <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>
              {item}
              {filter === item && <span aria-hidden="true">↗</span>}
            </button>
          ))}
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <button
              className={`project-card${project.featured ? ' project-card-featured' : ''}`}
              key={project.name}
              onClick={() => {
                setSelectedProject(project)
                dialogRef.current?.showModal()
              }}
            >
              <div className="project-image">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes={
                    project.featured
                      ? '(max-width: 760px) calc(100vw - 40px), (max-width: 1050px) calc(100vw - 64px), (max-width: 1392px) calc(100vw - 112px), 1280px'
                      : '(max-width: 760px) calc(100vw - 40px), (max-width: 1050px) calc(50vw - 47px), (max-width: 1392px) calc(50vw - 71px), 625px'
                  }
                />
                <span className="project-arrow" aria-hidden="true">
                  <ArrowUpRight size={21} />
                </span>
              </div>
              <div className="project-meta">
                <span>{project.name}</span>
                <span>{project.category}</span>
              </div>
              <h3>{project.title}</h3>
            </button>
          ))}
        </div>
      </section>
      <section className="pp-framework">
        <div className="pp-wrap pp-section">
          <p className="eyebrow">THE WAY WE SEE IT</p>
          <h2>
            Communication
            <br />
            moves <span className="lime">people.</span>
            <span className="framework-asterisk" aria-hidden="true">
              ✳
            </span>
          </h2>
          <div className="framework-steps">
            {[
              ['Perception', 'Change how people see.'],
              ['Behavior', 'Influence how they think and respond.'],
              ['Action', 'Move them to engage, adopt and support.'],
            ].map(([title, copy], i) => (
              <div key={title}>
                <div className="framework-step-title">
                  <span>0{i + 1}</span>
                  <ArrowRight size={23} />
                </div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="pp-section pp-wrap pp-process" id="approach">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 / OUR APPROACH</p>
            <h2>Purpose at every step.</h2>
          </div>
          <p>
            A strategic and creative journey.
            <br />
            From the first question to the next transformation.
          </p>
        </div>
        <div className="process-grid">
          {process.map(([title, copy], index) => (
            <div key={title}>
              <span className="process-index">0{index + 1}</span>
              <h3>
                {title}
                <span className="coral">.</span>
              </h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
        <div className="industries">
          <p>
            ACROSS INDUSTRIES.
            <br />
            ACROSS AUDIENCES.
          </p>
          <div>
            {[
              'Information technology',
              'Manufacturing & industrial',
              'Corporate & professional services',
              'Institutional & organizational',
              'Consumer & commercial brands',
              'Advocacy & social impact',
            ].map((industry) => (
              <span key={industry}>{industry}</span>
            ))}
          </div>
        </div>
      </section>
      <section className="pp-digital">
        <div className="pp-wrap digital-inner">
          <p className="eyebrow">CONNECTED THINKING. DIGITAL IMPACT.</p>
          <h2>Amplify. Engage. Convert.</h2>
          <p>
            A clear brand presence. Purposeful storytelling. Integrated campaigns.
            <br />
            We bring it together through community engagement and continuous optimization.
          </p>
          <a className="text-link" href="#contact">
            Let’s talk digital <ArrowUpRight size={19} />
          </a>
        </div>
        <span aria-hidden="true" className="digital-symbol">
          ↗
        </span>
      </section>
      <section className="pp-contact pp-section pp-wrap" id="contact">
        <div>
          <p className="eyebrow">05 / YOUR NEXT CHAPTER</p>
          <h2>
            Let’s make
            <br />
            <span className="coral">a difference.</span>
          </h2>
          <p>
            Have a challenge in mind?
            <br />
            Let’s turn it into communication that matters.
          </p>
          <ArrowDownRight className="contact-arrow" size={90} strokeWidth={1} />
        </div>
        <form onSubmit={downloadBrief} onChange={() => setBriefReady(false)}>
          <div className="form-row">
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                placeholder="Alex Santos"
                required
                maxLength={120}
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="alex@company.com"
                required
                maxLength={200}
              />
            </label>
          </div>
          <label>
            Organization <span>(optional)</span>
            <input
              name="organization"
              autoComplete="organization"
              placeholder="Your company or organization"
              maxLength={200}
            />
          </label>
          <label>
            What can we help you with?
            <select name="service" defaultValue="" required>
              <option value="" disabled>
                Select a service
              </option>
              {services.map((s) => (
                <option key={s.title}>{s.title}</option>
              ))}
              <option>Let’s figure it out together</option>
            </select>
          </label>
          <label>
            Tell us about your challenge
            <textarea
              name="challenge"
              rows={3}
              placeholder="A little about your brand, your goals, and what you’d like to change…"
              required
              maxLength={5000}
            />
          </label>
          <button className="pp-button dark-button" type="submit">
            Prepare your project brief <Download size={18} />
          </button>
          <p className="form-note">
            Download a brief to share with the Pinpoint team. This form saves a file to your device;
            it does not send an enquiry.
          </p>
          {briefReady && (
            <p className="brief-success" role="status">
              <Check size={18} /> Your brief is ready. Share the downloaded file with your Pinpoint
              contact.
            </p>
          )}
        </form>
      </section>
      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-label={selectedProject ? `${selectedProject.name} project` : 'Project details'}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialogRef.current?.close()
        }}
      >
        <div className="dialog-inner">
          <button
            className="dialog-close"
            aria-label="Close project"
            onClick={() => dialogRef.current?.close()}
          >
            <X />
          </button>
          {selectedProject && (
            <>
              <p className="eyebrow">{selectedProject.category}</p>
              <h2>{selectedProject.name}</h2>
              <figure className="dialog-image">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.imageAlt}
                  width={selectedProject.imageWidth}
                  height={selectedProject.imageHeight}
                  sizes="(max-width: 710px) calc(100vw - 78px), (max-width: 760px) 632px, 600px"
                />
                <figcaption>
                  {selectedProject.imageCaption ?? 'Illustrative project imagery'}
                </figcaption>
              </figure>
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.description}</p>
              <a className="text-link" href="#contact" onClick={() => dialogRef.current?.close()}>
                Have a similar challenge? Let’s talk <ArrowUpRight size={18} />
              </a>
            </>
          )}
        </div>
      </dialog>
    </main>
  )
}
