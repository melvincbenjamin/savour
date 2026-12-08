import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./brand.css";

const PHONES = [
  { display: "0802 077 2653", wa: "2348020772653" },
  { display: "0813 298 0773", wa: "2348132980773" },
];

const SERVICES = [
  { icon: "cloche", title: "Event catering", text: "Full-service menus for weddings, birthdays, naming ceremonies and corporate events, sized to your guest list." },
  { icon: "cup", title: "Small chops", text: "Party platters and packs of finger foods, ready to serve when guests arrive." },
  { icon: "cake", title: "Pastries & cakes", text: "Freshly baked cakes, pastries and treats for celebrations and everyday cravings." },
  { icon: "bowl", title: "Home & office meals", text: "Hot, home-style meals delivered to your door or your desk, one-off or on a regular schedule." },
  { icon: "people", title: "And more…", text: "Have something different in mind? Tell us what you need and we will plan it with you." },
];

const STEPS = [
  { title: "Tell us your plan", text: "Send the date, place, number of guests and what you would like served." },
  { title: "Get your quote", text: "We reply on WhatsApp with menu options and a price." },
  { title: "Enjoy the food", text: "We cook, deliver and set up. You focus on your guests." },
];

const ICONS = {
  cloche: <><circle cx="24" cy="10" r="2.5" /><path d="M6 35a18 18 0 0 1 36 0zM3 39h42" /></>,
  cup: <path d="M13 24c-4 0-6-3-5-6s4-4 6-3c1-4 5-6 10-6s9 2 10 6c3-1 6 1 6 4s-3 5-6 5M13 24l3 16h16l3-16z" />,
  cake: <path d="M6 32 40 22l-2 14-30 4zM6 32l32-10M8 40l-2-8" />,
  bowl: <path d="M6 24h36a18 16 0 0 1-36 0zM17 16c-2-3 2-4 0-8M25 16c-2-3 2-4 0-8M33 16c-2-3 2-4 0-8" />,
  people: <><circle cx="24" cy="15" r="6" /><circle cx="10" cy="20" r="4.5" /><circle cx="38" cy="20" r="4.5" /><path d="M12 40c0-8 5-13 12-13s12 5 12 13zM2 38c0-6 3-10 8-10M46 38c0-6-3-10-8-10" /></>,
};

function Icon({ name, size = 46 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="sv-icon"
    >
      {ICONS[name]}
    </svg>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <nav className="navbar navbar-expand-md sticky-top sv-nav">
      <div className="container">
        <a className="navbar-brand sv-brand" href="#top">
          Savouré<span className="sv-script">by Fikky</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`collapse navbar-collapse justify-content-end ${open ? "show" : ""}`}>
          <ul className="navbar-nav align-items-md-center gap-md-3">
            <li className="nav-item"><a className="nav-link" href="#services" onClick={close}>Services</a></li>
            <li className="nav-item"><a className="nav-link" href="#how" onClick={close}>How it works</a></li>
            <li className="nav-item"><a className="btn btn-sv-gold btn-sm rounded-pill px-3" href="#order" onClick={close}>Order</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header className="sv-hero text-center py-5">
      <div className="container py-3">
        <svg className="sv-cloche" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
          {ICONS.cloche}
          <path d="M33 8c-2-2 2-3 0-6" strokeWidth="1.4" />
        </svg>
        <h1 className="sv-title">Savouré</h1>
        <div className="sv-by sv-script">by Fikky</div>
        <div className="sv-sub mx-auto">CATERING SERVICES</div>
        <p className="sv-tag my-3">…Deliciously Yours.</p>
        <div className="d-flex flex-wrap justify-content-center gap-2">
          <a className="btn btn-sv-green btn-lg rounded-pill px-4" href="#order">Request a quote</a>
          <a className="btn btn-sv-gold btn-lg rounded-pill px-4" href={`https://wa.me/${PHONES[0].wa}`} target="_blank" rel="noopener noreferrer">
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </header>
  );
}

function Services() {
  return (
    <section id="services" className="py-5 sv-alt">
      <div className="container py-3">
        <div className="mb-4 col-lg-7 px-0">
          <h2 className="sv-h2">What we cook for you</h2>
          <p className="mt-2 mb-0">From a wedding reception to a Tuesday team lunch, we prepare the food and bring it to you.</p>
        </div>
        <div className="row g-3">
          {SERVICES.map((s) => (
            <div className="col-12 col-sm-6 col-lg-4" key={s.title}>
              <article className="card h-100 sv-card">
                <div className="card-body p-4">
                  <Icon name={s.icon} />
                  <h3 className="h4 sv-serif mt-3">{s.title}</h3>
                  <p className="card-text mb-0">{s.text}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how" className="py-5">
      <div className="container py-3">
        <div className="mb-4 col-lg-7 px-0">
          <h2 className="sv-h2">Ordering is simple</h2>
          <p className="mt-2 mb-0">Good Food. Great Mood. Here is how we get there.</p>
        </div>
        <div className="row g-4">
          {STEPS.map((s, i) => (
            <div className="col-md-4 d-flex gap-3" key={s.title}>
              <span className="sv-step flex-shrink-0">{i + 1}</span>
              <div>
                <h3 className="h5 sv-serif">{s.title}</h3>
                <p className="mb-0">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteForm() {
  const [form, setForm] = useState({
    name: "",
    service: SERVICES[0].title,
    date: "",
    guests: "",
    details: "",
  });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const lines = [
      "Hello Savouré by Fikky, I would like a quote.",
      `Name: ${form.name.trim()}`,
      `Service: ${form.service}`,
      form.date && `Date: ${form.date}`,
      form.guests && `Guests: ${form.guests}`,
      form.details.trim() && `Details: ${form.details.trim()}`,
    ].filter(Boolean);
    const url = `https://wa.me/${PHONES[0].wa}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="order" className="py-5 sv-dark">
      <div className="container py-3">
        <div className="mb-4 col-lg-7 px-0">
          <h2 className="sv-h2">Request a quote</h2>
          <p className="mt-2 mb-0">Fill this in and your message opens in WhatsApp, ready to send to Fikky.</p>
        </div>
        <form className="row g-3 col-lg-9 px-0" onSubmit={submit}>
          <div className="col-md-6">
            <label htmlFor="n" className="form-label">Your name</label>
            <input id="n" className="form-control" required autoComplete="name" value={form.name} onChange={set("name")} />
          </div>
          <div className="col-md-6">
            <label htmlFor="s" className="form-label">What do you need?</label>
            <select id="s" className="form-select" value={form.service} onChange={set("service")}>
              {SERVICES.map((s) => <option key={s.title}>{s.title}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label htmlFor="d" className="form-label">Date needed</label>
            <input id="d" type="date" className="form-control" value={form.date} onChange={set("date")} />
          </div>
          <div className="col-md-6">
            <label htmlFor="g" className="form-label">Number of people</label>
            <input id="g" type="number" min="1" inputMode="numeric" className="form-control" value={form.guests} onChange={set("guests")} />
          </div>
          <div className="col-12">
            <label htmlFor="m" className="form-label">Details</label>
            <textarea id="m" rows="4" className="form-control" placeholder="Location, menu ideas, allergies…" value={form.details} onChange={set("details")} />
          </div>
          <div className="col-12">
            <button type="submit" className="btn btn-sv-gold btn-lg rounded-pill px-4">Send on WhatsApp</button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="py-5">
      <div className="container d-flex flex-wrap align-items-center gap-3 gap-md-5">
        <div>
          <h2 className="h3 sv-serif mb-1">Talk to us</h2>
          <p className="mb-0">WhatsApp or call, we reply fast.</p>
        </div>
        {PHONES.map((p) => (
          <a key={p.wa} className="sv-phone" href={`https://wa.me/${p.wa}`} target="_blank" rel="noopener noreferrer">
            {p.display}
          </a>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="sv-footer text-center py-4">
      <div className="sv-script sv-motto">Good Food. Great Mood.</div>
      <div>Savouré by Fikky · Catering Services</div>
      <small className="opacity-75">…Deliciously Yours.</small>
    </footer>
  );
}

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <Hero />
      <main>
        <Services />
        <HowItWorks />
        <QuoteForm />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
