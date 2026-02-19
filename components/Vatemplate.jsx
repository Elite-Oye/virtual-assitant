import { useState, useEffect, useRef } from 'react';
import {
  Mail, Phone, MapPin, ExternalLink, ChevronDown,
  Star, Check, Play, Pause, Instagram, Linkedin,
  Twitter, Globe, ArrowRight, Menu, X
} from 'lucide-react';
import './va-template.css';

//when duplicating always : npm install

/* ══════════════════════════════════════════
     CUSTOMIZE THIS OBJECT — your client's info
══════════════════════════════════════════ */
const CLIENT = {
  name: "Amara Johnson",
  title: "Virtual Assistant & Project Manager",
  tagline: "I handle the details so you can focus on growth.",
  location: "Lagos, Nigeria",
  email: "amara@example.com",
  phone: "+234 801 234 5678",
  whatsapp: "2348012345678",
  photo: "/image.png",           // ← swap with client photo path
  bio: `I'm a detail-oriented Virtual Assistant with 4+ years of experience helping 
  entrepreneurs and small businesses run smoothly. I specialize in inbox management, 
  scheduling, social media, and keeping your business organised so you can focus on 
  what you do best.`,
  bio2: `I've worked with clients across the UK, US, and Nigeria — managing everything 
  from $50k project budgets to daily email inboxes. I'm reliable, fast, and I 
  genuinely care about the businesses I support.`,

  socials: {
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    twitter: "https://twitter.com/",
    website: "",
  },

  services: [
    {
      icon: "📥",
      title: "Inbox & Email Management",
      desc: "I sort, respond, and organize your inbox so nothing falls through the cracks.",
      price: "From ₦25,000/mo",
    },
    {
      icon: "📅",
      title: "Calendar & Scheduling",
      desc: "Appointments, reminders, travel plans — all handled with zero double-bookings.",
      price: "From ₦20,000/mo",
    },
    {
      icon: "📱",
      title: "Social Media Management",
      desc: "Content scheduling, engagement, and basic graphics for your platforms.",
      price: "From ₦40,000/mo",
    },
    {
      icon: "📊",
      title: "Data Entry & Research",
      desc: "Accurate data management, market research, and competitor analysis.",
      price: "From ₦15,000/mo",
    },
    {
      icon: "🗂️",
      title: "Project Coordination",
      desc: "Keeping teams on track, following up on tasks, and managing timelines.",
      price: "From ₦50,000/mo",
    },
    {
      icon: "✍️",
      title: "Content & Copywriting",
      desc: "Blog posts, newsletters, and website copy that sounds like you.",
      price: "From ₦30,000/mo",
    },
  ],

  skills: [
    { name: "Email Management", level: 95 },
    { name: "Google Workspace", level: 92 },
    { name: "Project Management", level: 88 },
    { name: "Social Media", level: 85 },
    { name: "Canva & Design", level: 80 },
    { name: "Customer Support", level: 90 },
  ],

  tools: [
    "Notion", "Trello", "Asana", "Slack",
    "Google Workspace", "Canva", "Calendly",
    "Mailchimp", "Monday.com", "Zapier",
    "HubSpot", "Zoom"
  ],

  portfolio: [
    {
      title: "E-commerce Brand Support",
      category: "Email + Social",
      result: "Reduced response time from 48hrs to 2hrs",
      emoji: "🛍️",
    },
    {
      title: "Coaching Business Management",
      category: "Scheduling + Admin",
      result: "Saved client 20+ hours per week",
      emoji: "🎯",
    },
    {
      title: "Real Estate VA Support",
      category: "CRM + Research",
      result: "Managed 150+ leads per month",
      emoji: "🏠",
    },
    {
      title: "Tech Startup Operations",
      category: "Project Coordination",
      result: "Delivered 3 product launches on time",
      emoji: "🚀",
    },
  ],

  // ── VIDEO SECTION ──
  // Paste YouTube or Vimeo embed URL (the /embed/ version)
  // e.g. "https://www.youtube.com/embed/VIDEO_ID"
  // Leave as "" to hide the video section
  videos: [
    {
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "How I Help Entrepreneurs Reclaim Their Time",
      caption: "Watch me explain my process and what working with me looks like",
    },
    {
      embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
      title: "Client Success Story — Coaching Business",
      caption: "A quick walkthrough of results from a 6-month engagement",
    },
  ],

  testimonials: [
    {
      name: "Rachel T.",
      role: "Online Business Owner, UK",
      text: "Amara completely transformed how my business runs. My inbox went from chaos to zero every day. I genuinely don't know what I'd do without her.",
      stars: 5,
    },
    {
      name: "David O.",
      role: "Real Estate Agent, Lagos",
      text: "Professional, fast, and incredibly reliable. She managed my CRM and follow-ups better than any full-time hire I've had.",
      stars: 5,
    },
    {
      name: "Priya M.",
      role: "Life Coach, Canada",
      text: "I hired Amara to manage my calendar and she's already saved me 15+ hours a week. Best investment I've made this year.",
      stars: 5,
    },
  ],
};

/* ── Scroll reveal hook ── */
const useReveal = (threshold = 0.1) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

const Reveal = ({ children, delay = 0, className = '' }) => {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`va-reveal ${visible ? 'va-revealed' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default function VATemplate() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeVideo, setActiveVideo] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <div className="va-root">

      {/* ── Decorative background ── */}
      <div className="va-bg-orbs">
        <div className="va-orb va-orb-1" />
        <div className="va-orb va-orb-2" />
        <div className="va-orb va-orb-3" />
      </div>

      {/* ══ NAV ══ */}
      <nav className={`va-nav ${scrolled ? 'va-nav-scrolled' : ''}`}>
        <div className="va-container va-nav-inner">
          <div className="va-nav-logo" onClick={() => scrollTo('hero')}>
            {CLIENT.name.split(' ')[0]}
            <span className="va-dot">.</span>
          </div>

          <ul className={`va-nav-links ${menuOpen ? 'open' : ''}`}>
            {['services', 'work', 'videos', 'testimonials', 'contact'].map(id => (
              <li key={id}>
                <button onClick={() => scrollTo(id)}>
                  {id.charAt(0).toUpperCase() + id.slice(1)}
                </button>
              </li>
            ))}
            <li>
              <a
                href={`https://wa.me/${CLIENT.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="va-nav-cta"
              >
                Hire Me
              </a>
            </li>
          </ul>

          <button className="va-hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* ══ HERO ══ */}
      <section id="hero" className="va-hero">
        <div className="va-container va-hero-grid">

          <div className="va-hero-text">
            <div className="va-hero-chip">✦ Available for new clients</div>
            <h1 className="va-hero-name">
              Hi, I'm <span className="va-gold">{CLIENT.name.split(' ')[0]}</span>
              <br />{CLIENT.name.split(' ')[1]}
            </h1>
            <p className="va-hero-title">{CLIENT.title}</p>
            <p className="va-hero-tagline">"{CLIENT.tagline}"</p>

            <div className="va-hero-actions">
              <a
                href={`https://wa.me/${CLIENT.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="va-btn-primary"
              >
                Work With Me <ArrowRight size={16} />
              </a>
              <button className="va-btn-ghost" onClick={() => scrollTo('work')}>
                See My Work <ChevronDown size={16} />
              </button>
            </div>

            <div className="va-hero-info">
              <span><MapPin size={13} /> {CLIENT.location}</span>
              <span><Mail size={13} /> {CLIENT.email}</span>
            </div>

            <div className="va-hero-socials">
              {CLIENT.socials.instagram && (
                <a href={CLIENT.socials.instagram} target="_blank" rel="noreferrer" className="va-social"><Instagram size={17} /></a>
              )}
              {CLIENT.socials.linkedin && (
                <a href={CLIENT.socials.linkedin} target="_blank" rel="noreferrer" className="va-social"><Linkedin size={17} /></a>
              )}
              {CLIENT.socials.twitter && (
                <a href={CLIENT.socials.twitter} target="_blank" rel="noreferrer" className="va-social"><Twitter size={17} /></a>
              )}
              {CLIENT.socials.website && (
                <a href={CLIENT.socials.website} target="_blank" rel="noreferrer" className="va-social"><Globe size={17} /></a>
              )}
            </div>
          </div>

          <div className="va-hero-image">
            <div className="va-img-frame">
              <div className="va-img-ring" />
              <div className="va-img-wrap">
                <img src={CLIENT.photo} alt={CLIENT.name} />
              </div>
            </div>
            <div className="va-hero-stat va-stat-1">
              <span className="va-stat-num">4+</span>
              <span className="va-stat-label">Years Experience</span>
            </div>
            <div className="va-hero-stat va-stat-2">
              <span className="va-stat-num">50+</span>
              <span className="va-stat-label">Happy Clients</span>
            </div>
          </div>

        </div>

        <div className="va-scroll-hint" onClick={() => scrollTo('services')}>
          <ChevronDown size={20} />
        </div>
      </section>

      {/* ══ ABOUT ══ */}
      <section className="va-about">
        <div className="va-container va-about-grid">
          <Reveal delay={0}>
            <div className="va-about-left">
              <div className="va-section-label">About Me</div>
              <h2 className="va-section-title">The person behind<br />the inbox</h2>
              <p>{CLIENT.bio}</p>
              <p>{CLIENT.bio2}</p>

              <div className="va-skills">
                <div className="va-skills-label">Core Skills</div>
                {CLIENT.skills.map((s, i) => (
                  <div key={i} className="va-skill-row">
                    <div className="va-skill-meta">
                      <span>{s.name}</span>
                      <span>{s.level}%</span>
                    </div>
                    <div className="va-skill-bar">
                      <div
                        className="va-skill-fill"
                        style={{ '--w': `${s.level}%`, animationDelay: `${i * 0.12}s` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="va-about-right">
              <div className="va-tools-box">
                <div className="va-tools-title">Tools I Use Daily</div>
                <div className="va-tools-grid">
                  {CLIENT.tools.map((t, i) => (
                    <div key={i} className="va-tool-chip">
                      <Check size={11} /> {t}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ SERVICES ══ */}
      <section id="services" className="va-services">
        <div className="va-container">
          <Reveal>
            <div className="va-section-label">What I Offer</div>
            <h2 className="va-section-title">Services & Pricing</h2>
          </Reveal>
          <div className="va-services-grid">
            {CLIENT.services.map((s, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="va-service-card">
                  <div className="va-service-emoji">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="va-service-price">{s.price}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ PORTFOLIO ══ */}
      <section id="work" className="va-work">
        <div className="va-container">
          <Reveal>
            <div className="va-section-label">My Work</div>
            <h2 className="va-section-title">Recent Projects</h2>
          </Reveal>
          <div className="va-work-grid">
            {CLIENT.portfolio.map((p, i) => (
              <Reveal key={i} delay={i * 90}>
                <div className="va-work-card">
                  <div className="va-work-emoji">{p.emoji}</div>
                  <div className="va-work-category">{p.category}</div>
                  <h3>{p.title}</h3>
                  <div className="va-work-result">
                    <Check size={13} /> {p.result}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ VIDEOS ══ */}
      {CLIENT.videos.length > 0 && (
        <section id="videos" className="va-videos">
          <div className="va-container">
            <Reveal>
              <div className="va-section-label">Watch & Learn</div>
              <h2 className="va-section-title">See Me in Action</h2>
            </Reveal>

            <div className="va-video-layout">
              {/* Main video */}
              <Reveal className="va-video-main-wrap">
                <div className="va-video-main">
                  <iframe
                    src={CLIENT.videos[activeVideo].embedUrl}
                    title={CLIENT.videos[activeVideo].title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="va-video-info">
                  <h3>{CLIENT.videos[activeVideo].title}</h3>
                  <p>{CLIENT.videos[activeVideo].caption}</p>
                </div>
              </Reveal>

              {/* Playlist */}
              {CLIENT.videos.length > 1 && (
                <Reveal delay={150} className="va-video-playlist">
                  <div className="va-playlist-label">More Videos</div>
                  {CLIENT.videos.map((v, i) => (
                    <button
                      key={i}
                      className={`va-playlist-item ${activeVideo === i ? 'active' : ''}`}
                      onClick={() => setActiveVideo(i)}
                    >
                      <div className="va-playlist-thumb">
                        <Play size={14} />
                      </div>
                      <div className="va-playlist-text">
                        <div className="va-playlist-title">{v.title}</div>
                        <div className="va-playlist-caption">{v.caption}</div>
                      </div>
                    </button>
                  ))}
                </Reveal>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ══ TESTIMONIALS ══ */}
      <section id="testimonials" className="va-testimonials">
        <div className="va-container">
          <Reveal>
            <div className="va-section-label">Client Love</div>
            <h2 className="va-section-title">What They Say</h2>
          </Reveal>
          <div className="va-testi-grid">
            {CLIENT.testimonials.map((t, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="va-testi-card">
                  <div className="va-stars">
                    {Array(t.stars).fill(0).map((_, si) => (
                      <Star key={si} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="va-testi-text">"{t.text}"</p>
                  <div className="va-testi-author">
                    <div className="va-testi-avatar">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="va-testi-name">{t.name}</div>
                      <div className="va-testi-role">{t.role}</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="contact" className="va-contact">
        <div className="va-container">
          <Reveal>
            <div className="va-contact-card">
              <div className="va-contact-glow" />
              <div className="va-section-label" style={{ justifyContent: 'center' }}>Get In Touch</div>
              <h2 className="va-section-title" style={{ textAlign: 'center', marginBottom: 12 }}>
                Ready to Get Your Time Back?
              </h2>
              <p className="va-contact-sub">
                Let's talk about what you need. First consultation is always free.
              </p>

              <div className="va-contact-options">
                <a
                  href={`https://wa.me/${CLIENT.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="va-btn-primary va-btn-lg"
                >
                  💬 Chat on WhatsApp
                </a>
                <a href={`mailto:${CLIENT.email}`} className="va-btn-ghost va-btn-lg">
                  <Mail size={17} /> Send an Email
                </a>
              </div>

              <div className="va-contact-details">
                <span><Phone size={13} /> {CLIENT.phone}</span>
                <span><MapPin size={13} /> {CLIENT.location}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="va-footer">
        <div className="va-container va-footer-inner">
          <div className="va-footer-name">
            {CLIENT.name.split(' ')[0]}<span className="va-dot">.</span>
          </div>
          <p>© 2026 {CLIENT.name}. All rights reserved.</p>
          <div className="va-footer-socials">
            {CLIENT.socials.instagram && (
              <a href={CLIENT.socials.instagram} target="_blank" rel="noreferrer"><Instagram size={16} /></a>
            )}
            {CLIENT.socials.linkedin && (
              <a href={CLIENT.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /></a>
            )}
            {CLIENT.socials.twitter && (
              <a href={CLIENT.socials.twitter} target="_blank" rel="noreferrer"><Twitter size={16} /></a>
            )}
          </div>
        </div>
      </footer>

    </div>
  );
}