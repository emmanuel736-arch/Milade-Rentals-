"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  CalendarDays,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    title: "Canopy Rentals",
    description: "Beautiful canopies and comfortable seating for your special events.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
  },
  {
    title: "Wedding Decorations",
    description: "Elegant decorations that make your celebration unforgettable.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
  },
  {
    title: "Wedding Planning",
    description: "Careful planning and coordination for your big day.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
  },
];

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingSent, setBookingSent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  function submitBooking(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const message = [
      "Hello Milade Rentals! I want to make a booking.",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Service: ${form.get("service")}`,
      `Event date: ${form.get("date")}`,
      `Location: ${form.get("location")}`,
      `Details: ${form.get("details")}`,
    ].join("\n");

    window.open(
      `https://wa.me/2340000000000?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    setBookingSent(true);
  }

  return (
    <main>
      <AnimatePresence>
        {loading && (
          <motion.div
            className="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="splash-content"
            >
              <div className="crown">♛</div>
              <h1>MILADE</h1>
              <p>RENTALS & EVENTS</p>
              <div className="gold-line" />
              <span>Making moments unforgettable</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="navbar">
        <a href="#" className="brand">
          <span>♛</span> MILADE RENTALS
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <a href="#booking" onClick={() => setMenuOpen(false)}>Book Us</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5 }}
          >
            <span className="eyebrow">
              <Sparkles size={15} /> PREMIUM EVENT SERVICES
            </span>

            <h1>
              Making Your
              <span> Special Moments </span>
              Unforgettable.
            </h1>

            <p>
              From beautiful canopies to breathtaking wedding decorations,
              we help turn your special occasions into wonderful memories.
            </p>

            <div className="hero-actions">
              <a href="#booking" className="gold-button">
                Book Our Services <ArrowRight size={18} />
              </a>
              <a href="#services" className="outline-button">
                Explore Services
              </a>
            </div>
          </motion.div>
        </div>

        <div className="hero-image">
          <div className="hero-image-overlay">
            <span>YOUR EVENT. OUR PASSION.</span>
          </div>
        </div>
      </section>

      <section className="intro">
        <span className="eyebrow">WELCOME TO MILADE RENTALS</span>
        <h2>We Create Events Worth Remembering.</h2>
        <p>
          Whether it is a wedding, birthday, celebration or special gathering,
          our team is ready to help make your occasion beautiful.
        </p>
      </section>

      <section className="section" id="services">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE OFFER</span>
          <h2>Our Services</h2>
          <p>Everything you need to make your event special.</p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <motion.article
              className="service-card"
              key={service.title}
              whileHover={{ y: -8 }}
            >
              <img src={service.image} alt={service.title} />
              <div className="service-info">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#booking">Book this service <ArrowRight size={15} /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="gallery-section" id="gallery">
        <div className="section-heading">
          <span className="eyebrow">OUR INSPIRATION</span>
          <h2>Beautiful Event Moments</h2>
        </div>

        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900" alt="Event decoration" />
          <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=900" alt="Wedding setup" />
          <img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900" alt="Wedding reception" />
        </div>
      </section>

      <section className="booking-section" id="booking">
        <div className="booking-text">
          <span className="eyebrow">LET'S PLAN SOMETHING BEAUTIFUL</span>
          <h2>Your Special Day Deserves Something Special.</h2>
          <p>
            Send us your event details and we will get back to you to discuss
            your booking.
          </p>

          <div className="booking-benefit">
            <CheckCircle2 /> Personalised event planning
          </div>
          <div className="booking-benefit">
            <CheckCircle2 /> Beautiful event arrangements
          </div>
          <div className="booking-benefit">
            <CheckCircle2 /> Friendly booking support
          </div>
        </div>

        <form className="booking-form" onSubmit={submitBooking}>
          <h3>Make a Booking</h3>

          <label>Your name</label>
          <input name="name" placeholder="Enter your full name" required />

          <label>Phone number</label>
          <input name="phone" type="tel" placeholder="Your phone number" required />

          <label>Choose a service</label>
          <select name="service" required defaultValue="">
            <option value="" disabled>Select a service</option>
            <option>Canopy Rentals</option>
            <option>Wedding Decorations</option>
            <option>Wedding Planning</option>
            <option>Other Event Services</option>
          </select>

          <label>Event date</label>
          <input name="date" type="date" required />

          <label>Event location</label>
          <input name="location" placeholder="Where is your event?" required />

          <label>Additional details</label>
          <textarea name="details" placeholder="Tell us more about your event..." rows={4} />

          <button type="submit" className="gold-button full-button">
            <CalendarDays size={18} /> Send Booking Request
          </button>

          {bookingSent && (
            <p className="success-message">
              Your WhatsApp booking message has been prepared.
            </p>
          )}
        </form>
      </section>

      <footer className="footer">
        <a href="#" className="brand"><span>♛</span> MILADE RENTALS</a>
        <p>Rent • Decorate • Plan</p>
        <p>Making your special occasions unforgettable.</p>
        <p className="copyright">© 2026 Milade Rentals. All rights reserved.</p>
      </footer>

      <a
        className="whatsapp-float"
        href="https://wa.me/2340000000000"
        target="_blank"
        rel="noreferrer"
        aria-label="Contact us on WhatsApp"
      >
        <Phone />
      </a>
    </main>
  );
}
