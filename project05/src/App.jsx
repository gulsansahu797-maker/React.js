
import { useState } from "react";
import {
  Menu,
  X,
  Car,
  Tractor,
  MapPin,
  Phone,
  MessageCircle,
  ArrowUpRight,
  ShieldCheck,
  Clock3,
  Route,
  CheckCircle2,
} from "lucide-react";

import "./App.css";

function App() {
  const whatsappNumber = "919131495863";

  // Car is charged per day; Tractor is charged per hour.
  const vehiclePrices = {
    Car: 2500,
    Tractor: 800,
  };

  const [form, setForm] = useState({
    name: "",
    phone: "",
    vehicleType: "Car",
    pickup: "",
    destination: "",
    date: "",
    duration: 1,
    message: "",
  });

  const [notice, setNotice] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const isTractor = form.vehicleType === "Tractor";
  const price = vehiclePrices[form.vehicleType];
  const duration = Math.max(1, Number(form.duration) || 1);
  const totalAmount = price * duration;
  const durationLabel = isTractor ? "Hour" : "Day";

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setNotice("");
  };

  const handleBooking = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.phone)) {
      setNotice("Please enter a valid 10-digit phone number.");
      return;
    }

    const bookingText = `
NEW GL SHAH TRANSPORT BOOKING

Customer Name: ${form.name}
Phone: ${form.phone}

Vehicle: ${form.vehicleType}
Pickup: ${form.pickup}
Destination: ${form.destination}

Booking Date: ${form.date}
Booking Duration: ${duration} ${durationLabel}(s)

Price Per ${durationLabel}: ₹${price}
Estimated Total: ₹${totalAmount}

Additional Details: ${form.message}

Please confirm vehicle availability and final booking price.
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      bookingText
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");

    setNotice("Your booking details are ready on WhatsApp.");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">

      {/* NAVBAR */}

      <nav className="navbar">
        <a href="#home" className="logo">
          <span>GL</span> SHAH
          <small>TRANSPORT</small>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#booking" onClick={closeMenu}>Booking</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a href="#booking" className="nav-button">
          Book Now <ArrowUpRight size={17} />
        </a>
      </nav>

      {/* HERO */}

      <header className="hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <p className="tagline">
            RELIABLE TRANSPORT • EVERY JOURNEY
          </p>

          <h1>
            Your Journey.
            <br />
            <span>Our Responsibility.</span>
          </h1>

          <p className="hero-description">
            Book cars for comfortable journeys and tractors
            for your agricultural needs. Simple booking,
            dependable service, and convenience you can trust.
          </p>

          <div className="hero-buttons">
            <a href="#booking" className="primary-button">
              Book Your Vehicle →
            </a>

            <a href="#services" className="secondary-button">
              Explore Services
            </a>
          </div>

          <div className="hero-note">
            <span>✓</span> Professional Service
            <span>✓</span> Easy Booking
          </div>
        </div>

        <div className="hero-card">
          <div className="hero-card-icon">
            <Route size={25} />
          </div>
          <h3>Every Journey Matters</h3>
          <p>Reliable booking for your travel and farm needs.</p>
        </div>
      </header>

      {/* STATS */}

      <section className="stats">
        <div>
          <h2>Reliable</h2>
          <p>Transport Support</p>
        </div>

        <div>
          <h2>Flexible</h2>
          <p>Booking Options</p>
        </div>

        <div>
          <h2>₹2500</h2>
          <p>Car Per Day</p>
        </div>

        <div>
          <h2>₹800</h2>
          <p>Tractor Per Hour</p>
        </div>
      </section>

      {/* ABOUT */}

      <section className="about section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1000"
            alt="Transportation service"
          />

          <div className="image-label">
            GL SHAH TRANSPORT
          </div>
        </div>

        <div className="about-content">
          <p className="section-label">
            ABOUT OUR COMPANY
          </p>

          <h2>
            Transport Solutions Built Around Your Needs.
          </h2>

          <p>
            GL SHAH TRANSPORT provides convenient vehicle
            booking services for different transportation
            requirements.
          </p>

          <p>
            Whether you need a car for your journey or a
            tractor for agricultural work, we make the
            booking process simple and convenient.
          </p>

          <div className="about-features">
            <div>
              <ShieldCheck />
              <span>Dependable Service</span>
            </div>

            <div>
              <Clock3 />
              <span>Easy Booking</span>
            </div>
          </div>

          <a href="#booking" className="text-link">
            Book Your Vehicle →
          </a>
        </div>
      </section>

      {/* SERVICES */}

      <section className="services section" id="services">
        <div className="section-heading">
          <p className="section-label">
            WHAT WE OFFER
          </p>

          <h2>Our Vehicle Services</h2>

          <p>
            Convenient booking options for your transportation needs.
          </p>
        </div>

        <div className="service-grid">
          <div className="service-card">
            <div className="service-icon">
              <Car size={35} />
            </div>

            <h3>Car Booking</h3>

            <p>
              Book a car for personal travel, family trips,
              business journeys and local transportation.
            </p>

            <h3>₹2,500 / Day</h3>

            <a href="#booking">Book a Car →</a>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Tractor size={35} />
            </div>

            <h3>Tractor Booking</h3>

            <p>
              Book a tractor for agricultural activities,
              farm work and other suitable requirements.
            </p>

            <h3>₹800 / Hour</h3>

            <a href="#booking">Book a Tractor →</a>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <MapPin size={35} />
            </div>

            <h3>Local Booking</h3>

            <p>
              Convenient booking requests for local
              transportation requirements.
            </p>

            <a href="#booking">Get Started →</a>
          </div>

          <div className="service-card">
            <div className="service-icon">
              <Route size={35} />
            </div>

            <h3>Long Distance</h3>

            <p>
              Submit your journey details for longer
              distance transportation arrangements.
            </p>

            <a href="#booking">Book Now →</a>
          </div>
        </div>
      </section>

      {/* BOOKING */}

      <section className="booking-section section" id="booking">
        <div className="booking-info">
          <p className="section-label">
            BOOK YOUR VEHICLE
          </p>

          <h2>
            Ready for Your Next Journey?
          </h2>

          <p>
            Choose your vehicle, enter your booking details
            and view your estimated booking amount.
          </p>

          <div className="booking-point">
            <CheckCircle2 /> Car booking at ₹2,500/day
          </div>

          <div className="booking-point">
            <CheckCircle2 /> Tractor booking at ₹800/hour
          </div>

          <div className="booking-point">
            <CheckCircle2 /> Automatic estimated price
          </div>

          <div className="booking-point">
            <CheckCircle2 /> WhatsApp booking request
          </div>

          <div className="booking-contact">
            <Phone />
            <div>
              <small>Need assistance?</small>
              <h3>+91 9131495863</h3>
            </div>
          </div>
        </div>

        {/* BOOKING FORM */}

        <form className="booking-form" onSubmit={handleBooking}>
          <h3>Vehicle Booking Form</h3>
          <p>Enter your details below</p>

          <div className="form-grid">
            <label>
              Full Name *

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
              />
            </label>

            <label>
              Phone Number *

              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="10-digit mobile number"
                pattern="[0-9]{10}"
                maxLength="10"
                required
              />
            </label>

            <label>
              Select Vehicle *

              <select
                name="vehicleType"
                value={form.vehicleType}
                onChange={handleChange}
                required
              >
                <option value="Car">🚗 Car Booking</option>
                <option value="Tractor">🚜 Tractor Booking</option>
              </select>
            </label>

            <label>
              Booking Date *

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </label>

            <label>
              Pickup Location *

              <input
                type="text"
                name="pickup"
                value={form.pickup}
                onChange={handleChange}
                placeholder="Enter pickup location"
                required
              />
            </label>

            <label>
              Destination *

              <input
                type="text"
                name="destination"
                value={form.destination}
                onChange={handleChange}
                placeholder="Enter destination"
                required
              />
            </label>

            <label className="duration-label">
              Number of {isTractor ? "Hours" : "Days"} *

              <input
                type="number"
                name="duration"
                min="1"
                max={isTractor ? "1000" : "365"}
                value={form.duration}
                onChange={handleChange}
                required
              />
            </label>
          </div>

          <label className="message-label">
            Additional Details

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your requirements..."
              rows="4"
            />
          </label>

          {/* PRICE DETAILS */}

          <div className="price-box">
            <p>Booking Price Details</p>

            <div className="price-row">
              <span>Vehicle</span>
              <strong>{form.vehicleType}</strong>
            </div>

            <div className="price-row">
              <span>Price Per {durationLabel}</span>
              <strong>
                ₹{price.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="price-row">
              <span>Number of {durationLabel}s</span>
              <strong>{duration}</strong>
            </div>

            <div className="price-total">
              <span>Estimated Total</span>
              <strong>
                ₹{totalAmount.toLocaleString("en-IN")}
              </strong>
            </div>

            <small>
              Final price and vehicle availability are subject
              to confirmation.
            </small>
          </div>

          <button type="submit" className="submit-button">
            Send Booking on WhatsApp →
          </button>

          {notice && (
            <p className="notice">
              {notice}
            </p>
          )}

          <small className="form-note">
            This is a booking request, not a confirmed reservation
            or online payment.
          </small>
        </form>
      </section>

      {/* CONTACT */}

      <section className="contact section" id="contact">
        <p className="section-label">
          GET IN TOUCH
        </p>

        <h2>Let's Move Forward Together.</h2>

        <p>
          Contact GL SHAH TRANSPORT for your vehicle booking requirements.
        </p>

        <div className="contact-grid">
          <div>
            <Phone />
            <h3>Phone</h3>
            <p>+91 9131495863</p>
          </div>

          <div>
            <MapPin />
            <h3>Location</h3>
            <p>Waidhan, Satya Hostel</p>
          </div>

          <div>
            <MessageCircle />
            <h3>WhatsApp</h3>
            <p>Send a booking request anytime</p>

            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer" id="footer">
        <a href="#home" className="logo footer-logo">
          <span>GL</span> SHAH
          <small>TRANSPORT</small>
        </a>

        <p>
          Reliable Transport. Responsible Service.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#booking">Booking</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} GL SHAH TRANSPORT.
          All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
