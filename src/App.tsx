import { type FormEvent, type ReactNode, useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  CircleHelp,
  Clock3,
  Droplets,
  Facebook,
  Instagram,
  MapPin,
  Menu,
  Phone,
  Quote,
  Send,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';

const logo = '/WhatsApp_Image_2026-12-29_at_5.05.29_AM.jpeg';

const images = {
  hero: 'https://images.pexels.com/photos/11822720/pexels-photo-11822720.jpeg?auto=compress&cs=tinysrgb&w=1800',
  blackCar: 'https://images.pexels.com/photos/261986/pexels-photo-261986.jpeg?auto=compress&cs=tinysrgb&w=1200',
  droplets: 'https://images.pexels.com/photos/9784178/pexels-photo-9784178.jpeg?auto=compress&cs=tinysrgb&w=1200',
  interior: 'https://images.pexels.com/photos/12959473/pexels-photo-12959473.jpeg?auto=compress&cs=tinysrgb&w=1200',
  vacuum: 'https://images.pexels.com/photos/5233264/pexels-photo-5233264.jpeg?auto=compress&cs=tinysrgb&w=1200',
  polish: 'https://images.pexels.com/photos/14615261/pexels-photo-14615261.jpeg?auto=compress&cs=tinysrgb&w=1200',
  wash: 'https://images.pexels.com/photos/6872172/pexels-photo-6872172.jpeg?auto=compress&cs=tinysrgb&w=1200',
  foam: 'https://images.pexels.com/photos/6873010/pexels-photo-6873010.jpeg?auto=compress&cs=tinysrgb&w=1200',
  wheel: 'https://images.pexels.com/photos/29132800/pexels-photo-29132800.jpeg?auto=compress&cs=tinysrgb&w=1200',
};

type Page = 'home' | 'about' | 'services' | 'gallery' | 'contact' | 'privacy';

type Service = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  icon: typeof Sparkles;
  accent: string;
};

const services: Service[] = [
  {
    title: 'Interior Deep Clean',
    eyebrow: '01 / INSIDE',
    description: 'A considered reset for the spaces you spend the most time in, from dashboard to floor mats.',
    image: images.interior,
    icon: Sparkles,
    accent: 'blue',
  },
  {
    title: 'Sand & Stain Removal',
    eyebrow: '02 / RESTORE',
    description: 'Targeted cleaning for island sand, daily buildup, and visible stains that need extra attention.',
    image: images.vacuum,
    icon: ShieldCheck,
    accent: 'orange',
  },
  {
    title: 'Exterior Hand Wash',
    eyebrow: '03 / OUTSIDE',
    description: 'A safe, careful hand wash that lifts surface grime while respecting your vehicle’s finish.',
    image: images.wash,
    icon: Droplets,
    accent: 'blue',
  },
  {
    title: 'Polish & Wax',
    eyebrow: '04 / FINISH',
    description: 'Bring back clarity, depth, and a clean gloss with polish and a refined protective wax finish.',
    image: images.polish,
    icon: Zap,
    accent: 'orange',
  },
  {
    title: 'Acid Washing',
    eyebrow: '05 / DETAIL',
    description: 'A specialized exterior treatment for appropriate surfaces, confirmed with you before service.',
    image: images.foam,
    icon: Car,
    accent: 'blue',
  },
  {
    title: 'Clay Bar Treatment',
    eyebrow: '06 / SMOOTH',
    description: 'Lift bonded surface contaminants so your paint feels smoother and looks more refined.',
    image: images.droplets,
    icon: BadgeCheck,
    accent: 'orange',
  },
];

const galleryItems = [
  { title: 'Paint reflections', category: 'Exterior', image: images.blackCar },
  { title: 'Clean cockpit', category: 'Interior', image: images.interior },
  { title: 'Hand wash in progress', category: 'Deep Cleaning', image: images.wash },
  { title: 'Gloss under light', category: 'Polishing', image: images.droplets },
  { title: 'Surface care', category: 'Wax & Finish', image: images.polish },
  { title: 'Detailing the carpet', category: 'Interior', image: images.vacuum },
  { title: 'Foam and finish', category: 'Deep Cleaning', image: images.foam },
  { title: 'Wheel details', category: 'Exterior', image: images.wheel },
];

const faqs = [
  { question: 'Where do you provide mobile detailing?', answer: 'Diamond Detailz 808 serves Honolulu and Oahu. Share your preferred location when you request a booking and we can confirm availability.' },
  { question: 'Do I need to provide water or power?', answer: 'Please mention what is available at your location when you reach out. We will confirm what is needed for the selected service.' },
  { question: 'How long does a detail take?', answer: 'Timing depends on the vehicle size and the level of cleaning needed. We can give you a better estimate after hearing about your vehicle.' },
  { question: 'Can I request multiple services?', answer: 'Yes. Choose “Multiple Services” in the booking form and tell us what you would like combined.' },
];

function getPage(): Page {
  const route = window.location.pathname.replace(/^\//, '').split('/')[0];
  return ['about', 'services', 'gallery', 'contact', 'privacy'].includes(route) ? route as Page : 'home';
}

function navigate(page: Page): void {
  const path = page === 'home' ? '/' : `/${page}`;
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function usePage(): [Page, (page: Page) => void] {
  const [page, setPage] = useState<Page>(getPage);

  useEffect(() => {
    const onPopState = () => setPage(getPage());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return [page, navigate];
}

function App() {
  const [page, goTo] = usePage();
  const [loading, setLoading] = useState(true);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.title = pageMeta[page].title;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute('content', pageMeta[page].description);
    const structuredData = document.getElementById('local-business-data');
    if (structuredData) {
      structuredData.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Auto detailing',
        name: 'Diamond Detailz 808',
        telephone: '+1-808-218-9059',
        areaServed: ['Honolulu', 'Oahu', 'Hawaii'],
        url: window.location.origin,
      });
    }
  }, [page]);

  const changePage = (nextPage: Page) => {
    if (nextPage === page) return;
    setTransitioning(true);
    window.setTimeout(() => {
      goTo(nextPage);
      window.setTimeout(() => setTransitioning(false), 100);
    }, 260);
  };

  return (
    <div className="app-shell">
      <div className={`page-loader ${loading ? 'is-visible' : 'is-hidden'}`} aria-hidden={!loading}>
        <div className="loader-mark">
          <img src={logo} alt="Diamond Detailz 808" />
          <span className="loader-ring" />
        </div>
        <p>PREPARING THE FINISH</p>
      </div>
      <div className={`route-wipe ${transitioning ? 'is-active' : ''}`} aria-hidden="true">
        <span /><span /><span />
      </div>
      <Header page={page} onNavigate={changePage} />
      <main id="main-content">
        {page === 'home' && <Home onNavigate={changePage} />}
        {page === 'about' && <About onNavigate={changePage} />}
        {page === 'services' && <Services onNavigate={changePage} />}
        {page === 'gallery' && <Gallery onNavigate={changePage} />}
        {page === 'contact' && <Contact onNavigate={changePage} />}
        {page === 'privacy' && <Privacy />}
      </main>
      <Footer onNavigate={changePage} />
      <MobileCallBar />
      <BackToTop />
    </div>
  );
}

const pageMeta: Record<Page, { title: string; description: string }> = {
  home: { title: 'Diamond Detailz 808 | Mobile Detailing in Honolulu', description: 'Premium mobile automotive detailing in Honolulu and across Oahu. Interior care, hand washing, polishing, waxing, and more.' },
  about: { title: 'About | Diamond Detailz 808', description: 'Learn about Diamond Detailz 808 and our detail-focused mobile automotive care across Honolulu and Oahu.' },
  services: { title: 'Services | Diamond Detailz 808', description: 'Explore mobile interior, exterior, polishing, waxing, sand removal, and specialty detailing services.' },
  gallery: { title: 'Gallery | Diamond Detailz 808', description: 'Explore a visual collection of premium automotive care, surface details, interiors, and hand wash moments.' },
  contact: { title: 'Book a Detail | Diamond Detailz 808', description: 'Request a mobile detailing booking in Honolulu or Oahu by phone or through our service request form.' },
  privacy: { title: 'Privacy Policy | Diamond Detailz 808', description: 'Privacy information for Diamond Detailz 808 website visitors.' },
};

function Header({ page, onNavigate }: { page: Page; onNavigate: (page: Page) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems: { label: string; page: Page }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About', page: 'about' },
    { label: 'Services', page: 'services' },
    { label: 'Gallery', page: 'gallery' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavigate = (nextPage: Page) => {
    setMenuOpen(false);
    onNavigate(nextPage);
  };

  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <button className="brand-lockup" onClick={() => handleNavigate('home')} aria-label="Go to Diamond Detailz home">
          <span className="brand-logo-wrap"><img src={logo} alt="" /></span>
          <span className="brand-name"><strong>DIAMOND</strong><em>Detailz 808</em></span>
        </button>
        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {navItems.map((item) => (
            <button key={item.page} className={page === item.page ? 'is-current' : ''} onClick={() => handleNavigate(item.page)}>
              {item.label}
            </button>
          ))}
          <button className="nav-book" onClick={() => handleNavigate('contact')}>Book now <ArrowUpRight size={15} /></button>
        </nav>
        <button className="mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}

function Home({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <>
      <section className="home-hero dark-section">
        <div className="hero-image" style={{ backgroundImage: `url(${images.hero})` }} />
        <div className="hero-grid" />
        <div className="page-width hero-content">
          <div className="hero-copy reveal-up">
            <p className="eyebrow"><span className="eyebrow-line" /> MOBILE DETAILING / HONOLULU + OAHU</p>
            <h1>Your car<br /><span>deserves</span> a<br />diamond finish.</h1>
            <p className="hero-description">Premium automotive care brought to your driveway. Thoughtful interior and exterior detailing, delivered wherever you are.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => onNavigate('contact')}>Book your detail <ArrowUpRight size={16} /></button>
              <a className="button button-ghost" href="tel:8082189059"><Phone size={15} /> 808-218-9059</a>
            </div>
          </div>
          <div className="hero-side-note"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></div>
          <div className="hero-stamp"><span>808</span><small>EST. / MOBILE / DETAILING</small></div>
        </div>
        <div className="hero-bottom-strip page-width"><span>HONOLULU, HAWAII</span><span>PRECISION / CARE / FINISH</span><span>DETAILS THAT SHOW</span></div>
      </section>

      <section className="intro-section page-width section-space">
        <div className="section-kicker">THE DIAMOND STANDARD <span /></div>
        <div className="intro-grid">
          <h2>Not just clean.<br /><span>Considered.</span></h2>
          <div className="intro-copy"><p>We believe the difference is in the details you notice after the first look: a smoother surface, a cleaner cabin, and the calm that comes with a vehicle cared for properly.</p><button className="text-link" onClick={() => onNavigate('about')}>Our approach <ArrowRight size={16} /></button></div>
        </div>
        <div className="stat-row">
          <div><strong>01</strong><span>Interior<br />reset</span></div>
          <div><strong>02</strong><span>Exterior<br />finish</span></div>
          <div><strong>03</strong><span>Mobile<br />convenience</span></div>
          <div className="stat-note">Your location.<br />Our attention to detail.</div>
        </div>
      </section>

      <section className="services-preview dark-section section-space">
        <div className="page-width">
          <SectionHeading index="01" title="What we do" text="The right service for the way you use your vehicle. Every visit is approached with patience, purpose, and a clean finish in mind." />
          <div className="service-grid">{services.slice(0, 4).map((service, index) => <ServiceCard key={service.title} service={service} index={index} onNavigate={onNavigate} />)}</div>
          <button className="button button-outline light-button" onClick={() => onNavigate('services')}>View all services <ArrowRight size={16} /></button>
        </div>
      </section>

      <section className="feature-band page-width section-space">
        <div className="feature-image" style={{ backgroundImage: `url(${images.droplets})` }}><div className="image-label">FINISH / 01</div></div>
        <div className="feature-content"><div className="section-kicker">THE MOBILE DIFFERENCE <span /></div><h2>Care that comes<br /><span>to you.</span></h2><p>From the driveway to the office car park, Diamond Detailz 808 makes professional detailing simple. No waiting room. No shortcuts. Just a focused finish at your preferred location.</p><ul className="check-list"><li><Check size={15} /> Serving Honolulu and Oahu</li><li><Check size={15} /> Interior and exterior services</li><li><Check size={15} /> Quote confirmed before service</li></ul><button className="text-link" onClick={() => onNavigate('contact')}>Find your service <ArrowRight size={16} /></button></div>
      </section>

      <section className="process-section section-space">
        <div className="page-width"><SectionHeading index="02" title="A simple process" text="Professional detailing without the complicated part." /><div className="process-grid">{[{ number: '01', title: 'Reach out', text: 'Call or send a request with a few details about your vehicle.' }, { number: '02', title: 'Choose your care', text: 'Tell us what your vehicle needs and where you would like us to meet you.' }, { number: '03', title: 'Enjoy the finish', text: 'We handle the details so you can get back to a cleaner, fresher drive.' }].map((step) => <div className="process-step" key={step.number}><span>{step.number}</span><h3>{step.title}</h3><p>{step.text}</p></div>)}</div></div>
      </section>

      <section className="quote-section dark-section"><div className="page-width quote-inner"><Quote size={36} className="quote-icon" /><blockquote>“The details are not the details.<br /><span>They make the design.</span>”</blockquote><p>— Charles Eames</p></div></section>
      <FAQSection />
      <CtaBanner onNavigate={onNavigate} />
    </>
  );
}

function SectionHeading({ index, title, text, light = false }: { index: string; title: string; text: string; light?: boolean }) {
  return <div className={`section-heading ${light ? 'is-light' : ''}`}><div className="section-heading-top"><span>{index}</span><div className="heading-rule" /></div><h2>{title}</h2><p>{text}</p></div>;
}

function ServiceCard({ service, index, onNavigate }: { service: Service; index: number; onNavigate: (page: Page) => void }) {
  const Icon = service.icon;
  return <article className={`service-card accent-${service.accent}`}><div className="service-card-image"><img src={service.image} alt={`${service.title} automotive detailing`} loading="lazy" /><span className="service-number">0{index + 1}</span><span className="service-icon"><Icon size={18} /></span></div><div className="service-card-content"><p className="card-eyebrow">{service.eyebrow}</p><h3>{service.title}</h3><p>{service.description}</p><button className="mini-link" onClick={() => onNavigate('services')}>Explore <ArrowUpRight size={14} /></button></div></article>;
}

function About({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <>
    <PageHero eyebrow="THE STORY / 01" title={<>More than a clean car.<br /><span>It’s about every detail.</span></>} description="Diamond Detailz 808 is a mobile automotive detailing service built around quality, convenience, and the little things that change how your vehicle feels." image={images.blackCar} />
    <section className="page-width section-space about-intro"><div className="about-intro-copy"><div className="section-kicker">THE APPROACH <span /></div><h2>Good work should<br /><span>feel effortless.</span></h2><p>We bring professional care to your preferred location in Honolulu and across Oahu. Our focus is straightforward: understand what your vehicle needs, treat each surface with intention, and leave you with a finish you can feel proud of.</p><button className="button button-primary" onClick={() => onNavigate('contact')}>Start a conversation <ArrowUpRight size={16} /></button></div><div className="about-note"><span className="big-mark">D</span><p>Diamond Detailz<br /><small>808 / HONOLULU / HI</small></p></div></section>
    <section className="dark-section section-space"><div className="page-width"><SectionHeading index="01" title="Our point of view" text="The work is practical. The standard is personal." light /><div className="approach-grid"><div className="approach-image"><img src={images.interior} alt="Detailed luxury vehicle interior" loading="lazy" /><span>INTERIOR / CARE</span></div><div className="approach-list"><ApproachRow number="01" title="Interior care" text="Deep cleaning, sand removal, stain removal, and a calmer cabin for everyday driving." /><ApproachRow number="02" title="Exterior care" text="Hand washing, polishing, waxing, and surface treatments chosen for your vehicle." /><ApproachRow number="03" title="Mobile convenience" text="A thoughtful service experience brought directly to your preferred location." /></div></div></div></section>
    <section className="mission-section page-width section-space"><div className="mission-quote"><Sparkles size={25} /><h2>“To make a cleaner,<br /><span>fresher drive easier to find.”</span></h2></div><div className="mission-detail"><p>That is the mission behind every visit. Not a rushed wash, not a one-size-fits-all package — just a detail-focused service that respects your time and your vehicle.</p><div className="location-pill"><MapPin size={16} /><span>Honolulu, Oahu, Hawaii</span></div></div></section>
    <FAQSection /><CtaBanner onNavigate={onNavigate} />
  </>;
}

function ApproachRow({ number, title, text }: { number: string; title: string; text: string }) { return <div className="approach-row"><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={18} /></div>; }

function Services({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return <>
    <PageHero eyebrow="THE MENU / 02" title={<>Professional care.<br /><span>Precisely delivered.</span></>} description="From deep interior cleaning to exterior treatments, choose the service that brings out the best in your vehicle." image={images.polish} />
    <section className="page-width section-space services-list"><div className="services-list-header"><div className="section-kicker">SERVICES / 06 <span /></div><p>Every vehicle is different. Request a quote and we’ll help you choose the right combination of services.</p></div>{services.map((service, index) => <div className="service-detail" key={service.title}><div className="service-detail-number">0{index + 1}</div><div className="service-detail-image"><img src={service.image} alt={`${service.title} service`} loading="lazy" /></div><div className="service-detail-copy"><p className="card-eyebrow">{service.eyebrow}</p><h2>{service.title}</h2><p>{service.description}</p><div className="detail-benefits"><span><Check size={13} /> Thoughtful surface care</span><span><Check size={13} /> Mobile service</span></div><button className="text-link" onClick={() => onNavigate('contact')}>Request this service <ArrowRight size={16} /></button></div></div>)}</section>
    <FAQSection /><CtaBanner onNavigate={onNavigate} />
  </>;
}

function Gallery({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<number | null>(null);
  const categories = ['All', 'Interior', 'Exterior', 'Deep Cleaning', 'Polishing', 'Wax & Finish'];
  const filtered = useMemo(() => filter === 'All' ? galleryItems : galleryItems.filter((item) => item.category === filter), [filter]);
  const selectedItem = selected === null ? null : galleryItems[selected];
  return <>
    <PageHero eyebrow="THE JOURNAL / 03" title={<>Every detail<br /><span>makes a difference.</span></>} description="A visual study of the surfaces, textures, and moments that make a vehicle feel cared for." image={images.droplets} />
    <section className="page-width section-space gallery-section"><div className="gallery-toolbar"><div className="section-kicker">SELECTED WORK / 08 <span /></div><div className="filter-list" role="tablist" aria-label="Gallery categories">{categories.map((category) => <button key={category} className={filter === category ? 'is-active' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div></div><div className="gallery-grid">{filtered.map((item) => { const originalIndex = galleryItems.indexOf(item); return <button className="gallery-tile" key={item.title} onClick={() => setSelected(originalIndex)}><img src={item.image} alt={item.title} loading="lazy" /><span className="gallery-tile-shade" /><span className="gallery-tile-meta"><small>{item.category}</small><strong>{item.title}</strong></span><span className="gallery-expand"><ArrowUpRight size={18} /></span></button>; })}</div><div className="gallery-disclaimer"><CircleHelp size={16} /><span>Photography includes real detailing environments and editorial automotive imagery. It is shown to communicate the craft and finish we aim for, not to represent a specific customer result.</span></div></section>
    {selectedItem && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery image preview" onClick={() => setSelected(null)}><button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close preview"><X /></button><img src={selectedItem.image} alt={selectedItem.title} onClick={(event) => event.stopPropagation()} /><div className="lightbox-caption"><small>{selectedItem.category}</small><strong>{selectedItem.title}</strong></div></div>}
    <FAQSection /><CtaBanner onNavigate={onNavigate} />
  </>;
}

function Contact({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true); };
  return <>
    <PageHero eyebrow="THE NEXT STEP / 04" title={<>Let’s get your vehicle<br /><span>looking its best.</span></>} description="Tell us what your vehicle needs and where you would like us to meet you. We’ll confirm the details with you directly." image={images.wash} />
    <section className="page-width section-space contact-layout"><div className="contact-info"><div className="section-kicker">CONTACT / BOOK <span /></div><h2>Start with a<br /><span>conversation.</span></h2><p>For the fastest response, call or text us. You can also send a request below and we’ll use it as a starting point for your booking.</p><div className="contact-cards"><a href="tel:8082189059" className="contact-card"><span><Phone size={18} /></span><div><small>CALL OR TEXT</small><strong>808-218-9059</strong></div><ArrowUpRight size={17} /></a><div className="contact-card"><span><MapPin size={18} /></span><div><small>SERVICE AREA</small><strong>Honolulu + Oahu, HI</strong></div></div><a href="https://www.facebook.com/diamond.detailz808" target="_blank" rel="noopener noreferrer" className="contact-card"><span><Facebook size={18} /></span><div><small>FOLLOW ALONG</small><strong>Diamond Detailz 808</strong></div><ArrowUpRight size={17} /></a></div></div><div className="booking-panel"><div className="booking-panel-head"><span>BOOKING REQUEST</span><CalendarDays size={20} /></div>{submitted ? <div className="form-success"><span><Check size={22} /></span><h3>Your request is ready.</h3><p>Thanks for sharing the details. Please call <a href="tel:8082189059">808-218-9059</a> to confirm availability and your appointment time.</p><button className="text-link" onClick={() => setSubmitted(false)}>Send another request <ArrowRight size={16} /></button></div> : <form onSubmit={handleSubmit}><div className="form-grid"><label>Full name<input required name="name" placeholder="Your name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="808-000-0000" /></label><label>Email address<input name="email" type="email" placeholder="you@example.com" /></label><label>Vehicle make + model<input required name="vehicle" placeholder="Toyota 4Runner" /></label><label>Vehicle year<input name="year" type="number" min="1950" max="2030" placeholder="2022" /></label><label>Preferred service<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}<option>Multiple Services</option><option>Other</option></select></label><label>Preferred appointment date<input name="date" type="date" /></label><label>Preferred location<input name="location" placeholder="Honolulu / Oahu location" /></label><label className="form-full">Additional details<textarea name="details" rows={4} placeholder="Tell us what your vehicle needs..." /></label></div><p className="form-note"><Clock3 size={14} /> Requests are reviewed by phone. No payment is taken online.</p><button className="button button-primary submit-button" type="submit">Request my booking <Send size={16} /></button></form>}</div></section>
    <section className="page-width map-section"><div className="map-copy"><div className="section-kicker">WHERE WE WORK <span /></div><h2>Honolulu<br /><span>and beyond.</span></h2><p>We are a mobile service covering Honolulu and Oahu. Contact us with your preferred location so we can confirm your booking details.</p><a className="text-link" href="https://www.google.com/maps/search/Honolulu,+HI" target="_blank" rel="noopener noreferrer">Open Honolulu in maps <ArrowUpRight size={16} /></a></div><div className="map-card"><div className="map-grid-lines" /><div className="map-water-label">PACIFIC OCEAN</div><div className="map-pin"><MapPin size={21} /><span>HONOLULU</span></div><div className="map-island" /><div className="map-coordinates">21.3069° N &nbsp; / &nbsp; 157.8583° W</div></div></section>
    <FAQSection /><CtaBanner onNavigate={onNavigate} />
  </>;
}

function PageHero({ eyebrow, title, description, image }: { eyebrow: string; title: ReactNode; description: string; image: string }) { return <section className="page-hero dark-section"><div className="page-hero-image" style={{ backgroundImage: `url(${image})` }} /><div className="page-hero-overlay" /><div className="page-width page-hero-inner"><p className="eyebrow"><span className="eyebrow-line" /> {eyebrow}</p><h1>{title}</h1><p className="page-hero-description">{description}</p></div><div className="page-hero-mark">D<span>808</span></div></section>; }

function FAQSection() { const [open, setOpen] = useState<number | null>(null); return <section className="faq-section page-width section-space"><div className="faq-intro"><div className="section-kicker">GOOD TO KNOW <span /></div><h2>Questions,<br /><span>answered.</span></h2><p>A few things people ask before booking a mobile detail.</p></div><div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${open === index ? 'is-open' : ''}`} key={faq.question}><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index}><span>{String(index + 1).padStart(2, '0')}</span><strong>{faq.question}</strong><ChevronDown size={18} /></button><div className="faq-answer"><p>{faq.answer}</p></div></div>)}</div></section>; }

function CtaBanner({ onNavigate }: { onNavigate: (page: Page) => void }) { return <section className="cta-banner dark-section"><div className="page-width cta-inner"><div><p className="eyebrow"><span className="eyebrow-line" /> READY WHEN YOU ARE</p><h2>Give your vehicle<br /><span>the diamond treatment.</span></h2></div><button className="button button-primary" onClick={() => onNavigate('contact')}>Book your detail <ArrowUpRight size={16} /></button></div></section>; }

function Privacy() { return <section className="page-width legal-page section-space"><div className="section-kicker">THE FINE PRINT <span /></div><h1>Privacy <span>Policy</span></h1><p className="legal-lead">Your privacy matters to Diamond Detailz 808.</p><div className="legal-copy"><p>This website is designed to help you learn about our mobile detailing services and request a booking. Information you provide through the request form is used only to respond to your inquiry and coordinate service details.</p><h2>Information you share</h2><p>When you contact us, you may choose to share your name, phone number, email address, vehicle details, preferred location, and service preferences. Please do not include sensitive personal information in the form.</p><h2>Third-party links</h2><p>This website may link to Facebook, Google Maps, or other third-party sites. Those services have their own privacy practices and policies.</p><h2>Questions</h2><p>For questions about this policy, contact Diamond Detailz 808 at <a href="tel:8082189059">808-218-9059</a>.</p></div></section>; }

function Footer({ onNavigate }: { onNavigate: (page: Page) => void }) { return <footer className="site-footer dark-section"><div className="page-width footer-grid"><div className="footer-brand"><button className="footer-logo" onClick={() => onNavigate('home')}><img src={logo} alt="Diamond Detailz 808" /></button><p>Professional mobile detailing for a cleaner, fresher drive across Honolulu and Oahu.</p><div className="social-links"><a href="https://www.facebook.com/diamond.detailz808" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><Facebook size={16} /></a><a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={16} /></a></div></div><div><h3>Explore</h3><button onClick={() => onNavigate('home')}>Home</button><button onClick={() => onNavigate('about')}>About us</button><button onClick={() => onNavigate('services')}>Services</button><button onClick={() => onNavigate('gallery')}>Gallery</button><button onClick={() => onNavigate('contact')}>Contact</button></div><div><h3>Services</h3><button onClick={() => onNavigate('services')}>Interior deep clean</button><button onClick={() => onNavigate('services')}>Sand + stain removal</button><button onClick={() => onNavigate('services')}>Hand wash</button><button onClick={() => onNavigate('services')}>Polish + wax</button><button onClick={() => onNavigate('services')}>Clay bar treatment</button></div><div className="footer-contact"><h3>Say hello</h3><a href="tel:8082189059">808-218-9059 <ArrowUpRight size={14} /></a><p>Honolulu, Oahu<br />Hawaii</p><a href="https://www.facebook.com/diamond.detailz808" target="_blank" rel="noopener noreferrer">Facebook page <ArrowUpRight size={14} /></a></div></div><div className="page-width footer-bottom"><span>© 2026 Diamond Detailz 808. All rights reserved.</span><button onClick={() => onNavigate('privacy')}>Privacy policy</button><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions <ArrowUpRight size={12} /></a></div></footer>; }

function MobileCallBar() { return <a className="mobile-call-bar" href="tel:8082189059"><Phone size={16} /> Call 808-218-9059</a>; }

function BackToTop() { const [visible, setVisible] = useState(false); useEffect(() => { const onScroll = () => setVisible(window.scrollY > 500); window.addEventListener('scroll', onScroll, { passive: true }); return () => window.removeEventListener('scroll', onScroll); }, []); return <button className={`back-to-top ${visible ? 'is-visible' : ''}`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={17} /></button>; }

export default App;
