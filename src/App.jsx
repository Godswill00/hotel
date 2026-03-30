import { useEffect, useMemo, useState } from 'react'
import './App.css'

const hotel = {
  name: 'Place2be Hotel and Suites',
  rating: 3.8,
  reviews: 240,
  location: 'Moshalashi Roundabout, Ipaja Rd, Alimosho, Lagos 100266, Lagos',
  contact: '0704 067 4660',
  description:
    'Set in the heart of Ipaja, Place2be Hotel and Suites offers a calm, contemporary atmosphere for business travelers, weekend guests, and city explorers.',
}

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'offers', label: 'Offers' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'location', label: 'Location' },
  { id: 'contact', label: 'Contact' },
]

const heroSlides = [
  {
    title: 'Elevated Comfort in Lagos',
    subtitle: 'Luxury-inspired city stays with effortless access to Ipaja and Alimosho.',
    image: 'https://images.hotels.ng/hotels/1438147/2c5620fd81_900x550.jpg',
  },
  {
    title: 'Relaxing Pool Atmosphere',
    subtitle: 'Refresh, unwind, and reset in a serene outdoor setting.',
    image: 'https://images.hotels.ng/hotels/1438147/e8b4294c62_900x550.jpg',
  },
  {
    title: 'Refined Rooms & Suites',
    subtitle: 'Thoughtfully styled interiors designed for restful nights.',
    image: 'https://images.hotels.ng/hotels/1438147/35e02cb4fe_900x550.jpg',
  },
  {
    title: 'Modern Hospitality Touches',
    subtitle: 'Service-focused experiences with practical premium amenities.',
    image: 'https://i.travelapi.com/lodging/108000000/107200000/107195300/107195233/b8e3ebdc_b.jpg',
  },
]

const roomTypes = [
  {
    name: 'Standard Room',
    price: 'From ₦27,500 / night',
    image: 'https://images.hotels.ng/hotels/1438147/35e02cb4fe_900x550.jpg',
    text: 'Ideal for short city stays with essential comfort and modern finishes.',
  },
  {
    name: 'Deluxe Room',
    price: 'From ₦89,148 / night',
    image: 'https://i.travelapi.com/lodging/108000000/107200000/107195300/107195233/777c8641_b.jpg',
    text: 'A larger room category with improved ambience and convenient workspace.',
  },
  {
    name: 'Premium Suite',
    price: 'From ₦90,002 / night',
    image: 'https://i.travelapi.com/lodging/108000000/107200000/107195300/107195233/916e58dc_b.jpg',
    text: 'Premium stay option designed for guests who prefer more space and privacy.',
  },
]

const amenities = [
  { icon: 'Wi-Fi', title: 'Free Wi-Fi', desc: 'Reliable connectivity across rooms and common areas.' },
  { icon: 'Pool', title: 'Pool', desc: 'Outdoor pool for leisure and light recreation.' },
  { icon: 'Room', title: 'Room Service', desc: 'In-room dining and guest support at your convenience.' },
  { icon: 'Laundry', title: 'Laundry', desc: 'Professional laundry service for short and long stays.' },
  { icon: 'Parking', title: 'Free Parking', desc: 'Complimentary parking within hotel premises.' },
  { icon: 'Dining', title: 'Restaurant', desc: 'On-site restaurant serving local and continental options.' },
]

const offers = [
  {
    provider: 'Hotels.ng',
    price: '₦27,500',
    note: 'Best base rate',
    link: 'https://hotels.ng/hotel/1438147-place2be-hotel',
    featured: true,
  },
  {
    provider: 'Expedia.com',
    price: '₦90,002',
    note: 'Free cancellation until 31 Mar • Free parking',
    link: 'https://www.expedia.com/Lagos-Hotels-Place2be-Hotel.h107195233.Hotel-Information',
  },
  {
    provider: 'Other options',
    price: 'From ₦89,148',
    note: 'Compare alternate partners and room categories',
    link: 'https://www.laterooms.com/hotel/lagos/place2be-hotel/',
  },
]

const gallery = [
  'https://images.hotels.ng/hotels/1438147/2c5620fd81_900x550.jpg',
  'https://images.hotels.ng/hotels/1438147/e8b4294c62_900x550.jpg',
  'https://images.hotels.ng/hotels/1438147/35e02cb4fe_900x550.jpg',
  'https://images.hotels.ng/hotels/1438147/631d415f19_900x550.jpg',
  'https://i.travelapi.com/lodging/108000000/107200000/107195300/107195233/b8e3ebdc_b.jpg',
  'https://i.travelapi.com/lodging/108000000/107200000/107195300/107195233/777c8641_b.jpg',
]

const reviews = [
  {
    name: 'Tolu A.',
    score: 4,
    text: 'Great spot for getting around Ipaja, and the staff are genuinely attentive and polite.',
  },
  {
    name: 'Ada K.',
    score: 4,
    text: 'Comfortable room, good pool environment, and smooth parking experience.',
  },
  {
    name: 'Femi O.',
    score: 3,
    text: 'Overall decent value, but check-in could be faster during peak periods.',
  },
  {
    name: 'Rita E.',
    score: 2,
    text: 'Laundry response was slower than expected on one evening of my stay.',
  },
]

const starText = (score) => {
  const rounded = Math.round(score)
  return '★'.repeat(rounded) + '☆'.repeat(5 - rounded)
}

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const brandedName = useMemo(
    () => (
      <>
        Place<span className="brand-two">2</span>be Hotel and Suites
      </>
    ),
    [],
  )

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5600)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.15 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const activeSlide = heroSlides[currentSlide]

  return (
    <div className="site-shell">
      <header className={`top-nav ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#home" className="logo" onClick={() => setMobileMenuOpen(false)}>
            {brandedName}
          </a>

          <button
            type="button"
            className="menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`} onClick={() => setMobileMenuOpen(false)}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="btn btn-gold nav-cta" href="#offers">
            Book Now
          </a>
        </div>
      </header>

      <section id="home" className="hero">
        <img src={activeSlide.image} alt={activeSlide.title} className="hero-image" />
        <div className="hero-filter" />
        <div className="hero-content container">
          <p className="hero-kicker">Luxury-Inspired Stay in Lagos</p>
          <h1>{brandedName}</h1>
          <p className="hero-subtitle">{activeSlide.subtitle}</p>
          <p className="hero-rating">
            <span>{starText(hotel.rating)}</span>
            <strong>{hotel.rating.toFixed(1)}★</strong>
            <span>({hotel.reviews} reviews)</span>
          </p>

          <div className="hero-ctas">
            <a className="btn btn-gold" href="#offers">
              Check Availability
            </a>
            <a className="btn btn-outline" href="#offers">
              Compare Prices
            </a>
          </div>

          <div className="slide-dots" role="tablist" aria-label="Hero slides">
            {heroSlides.map((slide, index) => (
              <button
                type="button"
                key={slide.title}
                aria-label={`Show slide ${index + 1}`}
                className={index === currentSlide ? 'active' : ''}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>

          <form className="booking-panel" onSubmit={(event) => event.preventDefault()}>
            <label>
              Check-in
              <input type="date" required />
            </label>
            <label>
              Check-out
              <input type="date" required />
            </label>
            <label>
              Guests
              <select defaultValue="2">
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </label>
            <button className="btn btn-dark" type="submit">
              Book Now
            </button>
          </form>
        </div>
      </section>

      <main>
        <section className="section reveal">
          <div className="container about-block">
            <p className="section-eyebrow">Overview</p>
            <h2>Welcome to a calmer side of city hospitality</h2>
            <p>{hotel.description}</p>
            <p>{hotel.location}</p>
          </div>
        </section>

        <section id="rooms" className="section reveal">
          <div className="container">
            <div className="section-head">
              <p className="section-eyebrow">Rooms & Suites</p>
              <h2>Stay spaces tailored to your travel rhythm</h2>
            </div>
            <div className="rooms-grid">
              {roomTypes.map((room) => (
                <article key={room.name} className="room-card">
                  <img src={room.image} alt={room.name} loading="lazy" />
                  <div className="room-body">
                    <h3>{room.name}</h3>
                    <p>{room.text}</p>
                    <div className="room-foot">
                      <span>{room.price}</span>
                      <a className="btn btn-gold small" href="#offers">
                        Book Now
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="amenities" className="section soft reveal">
          <div className="container">
            <div className="section-head">
              <p className="section-eyebrow">Amenities</p>
              <h2>Comfort essentials and practical premium touches</h2>
            </div>
            <div className="amenity-grid">
              {amenities.map((item) => (
                <article key={item.title} className="amenity-card">
                  <p className="amenity-icon">{item.icon}</p>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="offers" className="section reveal">
          <div className="container">
            <div className="section-head">
              <p className="section-eyebrow">Offers & Pricing</p>
              <h2>Compare rates across trusted booking channels</h2>
            </div>
            <div className="offers-grid">
              {offers.map((offer) => (
                <article key={offer.provider} className={`offer-card ${offer.featured ? 'featured' : ''}`}>
                  <p className="offer-provider">{offer.provider}</p>
                  <h3>{offer.price}</h3>
                  <p>{offer.note}</p>
                  <a className="btn btn-gold small" href={offer.link} target="_blank" rel="noreferrer">
                    Compare Prices
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal">
          <div className="container">
            <div className="section-head">
              <p className="section-eyebrow">Photo Gallery</p>
              <h2>Authentic views of rooms, pool, exterior and amenities</h2>
            </div>
            <div className="photo-grid">
              {gallery.map((image) => (
                <img key={image} src={image} alt="Place2be Hotel and Suites gallery" loading="lazy" />
              ))}
            </div>
          </div>
        </section>

        <section id="reviews" className="section soft reveal">
          <div className="container">
            <div className="section-head">
              <p className="section-eyebrow">Reviews</p>
              <h2>
                {hotel.rating.toFixed(1)}★ guest rating from {hotel.reviews} reviews
              </h2>
            </div>
            <div className="review-grid">
              {reviews.map((review) => (
                <article key={review.name} className="review-card">
                  <div className="review-top">
                    <h3>{review.name}</h3>
                    <span>{starText(review.score)}</span>
                  </div>
                  <p>{review.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="location" className="section reveal">
          <div className="container location-wrap">
            <div>
              <p className="section-eyebrow">Location & Directions</p>
              <h2>Easy access from Moshalashi Roundabout, Ipaja</h2>
              <p>{hotel.location}</p>
              <p>
                From Ipaja Road, head toward Moshalashi Roundabout and continue to Place2be Hotel and
                Suites. Use onsite parking on arrival.
              </p>
              <a
                className="btn btn-dark"
                href="https://www.google.com/maps/search/?api=1&query=Moshalashi+Roundabout+Ipaja+Rd+Alimosho+Lagos"
                target="_blank"
                rel="noreferrer"
              >
                Get Directions
              </a>
            </div>
            <iframe
              title="Place2be Hotel and Suites map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Moshalashi+Roundabout,+Ipaja+Rd,+Alimosho,+Lagos&output=embed"
            />
          </div>
        </section>

      </main>

      <footer id="contact" className="footer reveal">
        <div className="container footer-inner">
          <div>
            <p className="section-eyebrow">Contact</p>
            <h2>{brandedName}</h2>
            <p>{hotel.location}</p>
            <p>Phone: {hotel.contact}</p>
          </div>
          <div className="footer-actions">
            <a className="btn btn-gold" href="#offers">
              Check Availability
            </a>
            <a className="btn btn-outline" href="tel:07040674660">
              Call Now
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App