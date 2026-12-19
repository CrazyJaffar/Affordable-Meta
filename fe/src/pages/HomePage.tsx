import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BadgeDollarSign,
  CheckCircle2,
  Clock,
  FileText,
  Headphones,
  Mail,
  MapPin,
  PackageCheck,
  Phone,
  Search,
  ShieldCheck,
  Star,
  Timer,
  Truck,
  Users,
  Warehouse,
  Wrench,
} from "lucide-react";
import ASSETS from "../assets";
import Layout from "../components/Layout";
import QuoteForm from "../components/QuoteForm";
import { POPULAR_MAKES, SITE } from "../utils/constants";

const DELIVERIES = [
  {
    type: "Engine",
    title: "3.5L V6 OEM Engine Assembly",
    spec: "Complete Long Block • Inspected & Compression Tested",
    img: ASSETS.deliveredEngine1,
    alt: "Inspected V6 OEM engine strapped on shipping pallet",
    inspection: "Multi-Point Check",
  },
  {
    type: "Transmission",
    title: "Automatic OEM Transmission",
    spec: "Includes Torque Converter • Fluid & Seal Inspected",
    img: ASSETS.deliveredTransmission1,
    alt: "Inspected automatic transmission strapped on shipping pallet",
    inspection: "Bench & Visual Check",
  },
  {
    type: "Engine",
    title: "V8 Truck & SUV Engine Assembly",
    spec: "Heavy-Duty OEM Powertrain • Palletized for Safe Transit",
    img: ASSETS.deliveredEngine2,
    alt: "Inspected V8 truck engine strapped on shipping pallet",
    inspection: "Multi-Point Check",
  },
];

type PartCategory = "all" | "powertrain" | "electronics";

const PARTS: Array<{
  title: string;
  value: string;
  category: Exclude<PartCategory, "all">;
  img: string;
  k1: string;
  v1: string;
  k2: string;
  v2: string;
  primary: boolean;
}> = [
  { title: "Used OEM Engine", value: "Engine", category: "powertrain", img: ASSETS.parts.engine, k1: "Options", v1: "4-Cyl / V6 / V8", k2: "Warranty", v2: "Included", primary: true },
  { title: "Used Transmission", value: "Transmission", category: "powertrain", img: ASSETS.parts.transmission, k1: "Types", v1: "Auto / Manual / CVT", k2: "Shipping", v2: "Free US", primary: true },
  { title: "Rebuilt Engine", value: "Rebuilt Engine", category: "powertrain", img: ASSETS.parts.rebuildEngine, k1: "Condition", v1: "Rebuilt OEM", k2: "Warranty", v2: "Long-Term", primary: true },
  { title: "Rebuilt Transmission", value: "Rebuilt Transmission", category: "powertrain", img: ASSETS.parts.rebuildTransmission, k1: "Condition", v1: "Rebuilt OEM", k2: "Shipping", v2: "Free US", primary: true },
  { title: "ABS Pumps", value: "ABS Pump", category: "electronics", img: ASSETS.parts.absPumps, k1: "Grade", v1: "Tested OEM", k2: "Fitment", v2: "Verified", primary: false },
  { title: "Headlamps", value: "Headlamps", category: "electronics", img: ASSETS.parts.headlamps, k1: "Types", v1: "LED / HID / Halogen", k2: "Grade", v2: "OEM Assembly", primary: false },
  { title: "ECU / Computer", value: "ECU / Computer", category: "electronics", img: ASSETS.parts.computer, k1: "Module", v1: "ECM / PCM / TCM", k2: "Warranty", v2: "Included", primary: false },
  { title: "Radio / Audio", value: "Radio", category: "electronics", img: ASSETS.parts.radio, k1: "Type", v1: "Factory OEM", k2: "Shipping", v2: "Free US", primary: false },
];

const WHY_ITEMS = [
  { icon: Warehouse, title: "Extensive Inventory", desc: "One of the largest networks of used OEM engines and transmissions in the USA." },
  { icon: Wrench, title: "Wide Range of Parts", desc: "Complete assemblies and components for domestic, Asian, and European makes." },
  { icon: ShieldCheck, title: "Quality Assurance", desc: "Every ordered item is inspected before dispatch for dependable performance." },
  { icon: Award, title: "Long-Term Warranty", desc: "All qualifying pre-owned parts come backed by solid warranty protection." },
  { icon: Truck, title: "Free US Shipping", desc: "Complimentary shipping and damage coverage throughout the continental USA." },
  { icon: Timer, title: "Save Time & Money", desc: "Skip calling dozens of yards — one quick request searches our entire network." },
  { icon: BadgeDollarSign, title: "Affordable Prices", desc: "Fair OEM used pricing without inflated dealership markups." },
  { icon: PackageCheck, title: "Doorstep Delivery", desc: "Fast freight delivery directly to your residence or repair facility." },
  { icon: Headphones, title: "24/7 Support", desc: "Friendly specialists ready to help with fitment, quotes, and tracking." },
  { icon: CheckCircle2, title: "Certified Engines", desc: "Every engine is tested and checked before it leaves our hub." },
];

const FAQS = [
  {
    q: "How do I confirm that a used engine or transmission fits my vehicle?",
    a: "Simply enter your vehicle's year, make, model, and part in our quote form. Our specialists verify exact OEM compatibility before your order is confirmed.",
  },
  {
    q: "Do your used OEM auto parts come with a warranty?",
    a: "Yes. Every qualifying pre-owned engine, transmission, and assembly is inspected prior to dispatch and includes warranty protection. Review full coverage on our Policies page.",
  },
  {
    q: "Is shipping really free across the United States?",
    a: "Yes, we provide free shipping and damage protection services throughout the continental United States, delivering directly to your home or repair shop.",
  },
  {
    q: "What is your cancellation and return policy?",
    a: "You may cancel an order before official confirmation Monday through Friday, 9:00 AM to 6:00 PM. Authorized returns are accepted within 90 calendar days in original, unopened packaging.",
  },
];

const HomePage: React.FC = () => {
  const [prefillMake, setPrefillMake] = useState("");
  const [prefillPart, setPrefillPart] = useState("");
  const [partTab, setPartTab] = useState<PartCategory>("all");
  const [makeFilter, setMakeFilter] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const visibleParts = useMemo(
    () => (partTab === "all" ? PARTS : PARTS.filter((p) => p.category === partTab)),
    [partTab]
  );

  const filteredMakes = useMemo(() => {
    const q = makeFilter.trim().toLowerCase();
    return q ? POPULAR_MAKES.filter((m) => m.toLowerCase().includes(q)) : POPULAR_MAKES;
  }, [makeFilter]);

  const scrollToForm = (opts?: { make?: string; part?: string }) => {
    if (opts?.make) setPrefillMake(opts.make);
    if (opts?.part) setPrefillPart(opts.part);
    document.getElementById("quote-form-anchor")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      document.getElementById("hero-year")?.focus();
    }, 450);
  };

  return (
    <Layout>
      {/* Daylight Hero */}
      <section className="hero">
        <div className="hero-dots" aria-hidden="true" />
        <div className="hero-glow" aria-hidden="true" />

        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="pulse-dot" aria-hidden="true" />
              <span>In Stock &amp; Ready to Ship &bull; 2,000+ US Yards</span>
            </div>

            <h1 className="hero-title">
              Quality Used <span className="hero-title-accent">Engines &amp; Transmissions</span>{" "}
              Without Dealer Markups
            </h1>

            <p className="hero-subtitle">
              Skip overpriced dealership replacements. Every OEM used or rebuilt engine and
              transmission is inspected, warranty-backed, and shipped <strong>free</strong>{" "}
              straight to your home or repair shop anywhere in the USA.
            </p>

            <ul className="hero-checklist">
              <li><CheckCircle2 size={19} aria-hidden="true" /><span>Warranty Included</span></li>
              <li><CheckCircle2 size={19} aria-hidden="true" /><span>Free Nationwide US Shipping</span></li>
              <li><CheckCircle2 size={19} aria-hidden="true" /><span>Exact OEM Fitment Verified</span></li>
              <li><CheckCircle2 size={19} aria-hidden="true" /><span>Extra 10% Off Select Payments</span></li>
            </ul>

            <div className="hero-actions">
              <a href={`tel:${SITE.phoneHref}`} className="hero-call-card">
                <span className="hero-call-icon" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <span className="hero-call-meta">
                  <span>Call a Specialist 24/7</span>
                  <strong>{SITE.phoneDisplay}</strong>
                </span>
              </a>

              <a href={`mailto:${SITE.email}`} className="btn btn-outline-dark btn-lg">
                <Mail size={17} aria-hidden="true" />
                <span>Email Support</span>
              </a>
            </div>

            <div className="hero-proof-row">
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-rating-pill"
              >
                <span className="stars" aria-hidden="true">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </span>
                <span className="hero-rating-text">
                  <strong>{SITE.googleRating} / 5 ({SITE.googleReviewsCount} Reviews)</strong>
                  <span>St Joseph, MO &bull; Verified Google Hub</span>
                </span>
              </a>

              <div className="hero-mini-badges">
                <div className="hero-mini-badge">
                  <img src={ASSETS.warranty} alt="Warranty Covered" />
                </div>
                <div className="hero-mini-badge">
                  <img src={ASSETS.guarantee} alt="100% Quality Guarantee" />
                </div>
              </div>
            </div>
          </div>

          <QuoteForm prefillMake={prefillMake} prefillPart={prefillPart} idPrefix="hero" />
        </div>
      </section>

      {/* Trust Strip */}
      <section className="trust-strip">
        <div className="container trust-strip-grid">
          <div className="trust-strip-item">
            <div className="trust-strip-icon"><ShieldCheck size={20} /></div>
            <div><strong>Warranty Backed</strong><span>Protected OEM assemblies</span></div>
          </div>
          <div className="trust-strip-item">
            <div className="trust-strip-icon"><Truck size={20} /></div>
            <div><strong>Free US Shipping</strong><span>Home or shop delivery</span></div>
          </div>
          <div className="trust-strip-item">
            <div className="trust-strip-icon"><Clock size={20} /></div>
            <div><strong>Fast Quote Desk</strong><span>24/7 online submissions</span></div>
          </div>
          <div className="trust-strip-item">
            <div className="trust-strip-icon"><Users size={20} /></div>
            <div><strong>40,000+ Served</strong><span>Drivers &amp; auto shops</span></div>
          </div>
        </div>
      </section>

      {/* 10% Payment Offer */}
      <section className="section">
        <div className="container">
          <div className="offer-card">
            <div className="offer-top">
              <div className="offer-badge">
                <span className="offer-badge-num">10%</span>
                <span className="offer-badge-word">OFF</span>
              </div>
              <div className="offer-copy">
                <h2>Save 10% on CashApp Card, Zelle, Chime, Venmo &amp; PayPal</h2>
                <p>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>
                    Pay with confidence — instant 10% savings applied on qualifying payment
                    methods for your engine or transmission order.
                  </span>
                </p>
              </div>
              <button type="button" onClick={() => scrollToForm()} className="btn btn-primary btn-lg">
                Claim 10% Off Quote →
              </button>
            </div>
            <div className="payment-pills">
              <div className="payment-pill"><strong>CashApp</strong><span>CashApp Card</span></div>
              <div className="payment-pill"><strong>Zelle</strong><span>Direct Transfer</span></div>
              <div className="payment-pill"><strong>Chime</strong><span>Instant Pay</span></div>
              <div className="payment-pill"><strong>Venmo</strong><span>Venmo Card</span></div>
              <div className="payment-pill"><strong>PayPal</strong><span>PayPal Card</span></div>
            </div>
            <p className="offer-footnote">
              Major Credit &amp; Debit Cards Also Accepted &bull; Official Invoices &amp; Shipment Tracking Provided
            </p>
          </div>
        </div>
      </section>

      {/* Google Reviews */}
      <section className="section section-muted">
        <div className="container">
          <div className="reviews-card">
            <div>
              <span className="eyebrow eyebrow-emerald">Verified Google Business Profile</span>
              <h2 className="section-title" style={{ marginBottom: 8 }}>
                Rated {SITE.googleRating} / 5 on Google
              </h2>
              <p className="section-desc">
                Drivers and repair shops trust <strong>{SITE.addressLine1}</strong> in St Joseph, MO
                for tested OEM engines and transmissions.
              </p>
              <div className="reviews-meta">
                <div className="meta-pill">
                  <span className="stars" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </span>
                  <span>{SITE.googleRating} ★ &bull; {SITE.googleReviewsCount} Reviews</span>
                </div>
                <div className="meta-pill">
                  <MapPin size={15} aria-hidden="true" />
                  <span>1206 Grand Ave, St Joseph, MO 64505</span>
                </div>
              </div>
            </div>
            <div className="reviews-right">
              <img src={ASSETS.reviews} alt="Google Customer Reviews" className="reviews-badge-img" loading="lazy" />
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
                Read Reviews on Google ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Deliveries */}
      <section className="section" id="deliveries">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow-emerald">Completed Customer Dispatches</span>
            <h2 className="section-title">Recently Delivered Engines &amp; Transmissions</h2>
            <p className="section-desc">
              Real warehouse-prepared photos and inspection highlights from customer shipments delivered across the USA.
            </p>
          </div>

          <div className="deliveries-grid">
            {DELIVERIES.map((item) => (
              <article className="delivery-card" key={item.title}>
                <div className="delivery-media">
                  <img src={item.img} alt={item.alt} loading="lazy" />
                  <div className="delivery-overlay">
                    <span className="pill-delivered">✓ Delivered</span>
                    <span className="pill-grade">Grade A</span>
                  </div>
                </div>
                <div className="delivery-body">
                  <span className="delivery-type">{item.type}</span>
                  <h3>{item.title}</h3>
                  <p className="delivery-spec">{item.spec}</p>
                  <div className="delivery-stats">
                    <div className="delivery-stat"><small>Inspection</small><span>{item.inspection}</span></div>
                    <div className="delivery-stat"><small>Protection</small><span>Warranty Included</span></div>
                  </div>
                  <div className="delivery-tags">
                    <span className="tag-green">Free US Freight</span>
                    <span className="tag-green">Tested OEM</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="section-footnote">
            Representative warehouse dispatch examples shown. Exact mileage and warranty terms vary by vehicle order.
          </p>
        </div>
      </section>

      {/* Parts Catalog with Filter Tabs */}
      <section className="section section-muted" id="parts">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">OEM Powertrains &amp; Assemblies</span>
            <h2 className="section-title">Popular Used &amp; Rebuilt Parts In Stock</h2>
            <p className="section-desc">
              Filter by category or tap any part below to instantly pre-fill your quote form.
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter parts by category">
            <button
              type="button"
              role="tab"
              aria-selected={partTab === "all"}
              className={`filter-tab ${partTab === "all" ? "active" : ""}`}
              onClick={() => setPartTab("all")}
            >
              All Parts ({PARTS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={partTab === "powertrain"}
              className={`filter-tab ${partTab === "powertrain" ? "active" : ""}`}
              onClick={() => setPartTab("powertrain")}
            >
              Engines &amp; Transmissions
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={partTab === "electronics"}
              className={`filter-tab ${partTab === "electronics" ? "active" : ""}`}
              onClick={() => setPartTab("electronics")}
            >
              Electronics &amp; Modules
            </button>
          </div>

          <div className="parts-grid">
            {visibleParts.map((p) => (
              <article className="part-card" key={p.title}>
                <div className="part-img-box">
                  <img src={p.img} alt={p.title} loading="lazy" />
                </div>
                <div className="part-card-top">
                  <h3>{p.title}</h3>
                  <span className="stock-badge">● In Stock</span>
                </div>
                <div className="part-features">
                  <div className="part-feature-row"><span>{p.k1}</span><strong>{p.v1}</strong></div>
                  <div className="part-feature-row"><span>{p.k2}</span><strong>{p.v2}</strong></div>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToForm({ part: p.value })}
                  className={`btn btn-block ${p.primary ? "btn-primary" : "btn-outline-dark"}`}
                >
                  Quote {p.value} →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Split */}
      <section className="section">
        <div className="container split-grid">
          <div className="split-copy">
            <span className="eyebrow">Trusted Across the USA</span>
            <h2>Welcome to {SITE.brandName}</h2>
            <p className="split-lead">
              Your one-stop source for tested used engines, transmissions, and OEM automotive parts — built for reliability without dealership pricing.
            </p>
            <p className="split-body">
              Located at 1206 Grand Ave in St Joseph, Missouri and shipping nationwide across the United States, our goal is simple: deliver inspected, high-quality OEM powertrains fast without burning a hole in your pocket.
            </p>
            <div className="split-actions">
              <button type="button" onClick={() => scrollToForm()} className="btn btn-primary btn-lg">
                Request a Free Quote →
              </button>
              <Link to="/about" className="btn btn-outline-dark btn-lg">
                Learn More About Us
              </Link>
            </div>
          </div>
          <div className="visual-frame">
            <img src={ASSETS.home2car} alt="Quality OEM used engines and transmissions" loading="lazy" />
            <div className="floating-chip">
              <strong>OEM Quality Assured</strong>
              <span>Inspected, Certified &amp; Ready to Ship</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Fast 3-Step Process</span>
            <h2 className="section-title">How Getting Your Part Works</h2>
            <p className="section-desc">
              No account needed, no waiting on hold. Just share your vehicle details and we handle the rest.
            </p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <span className="step-badge">1</span>
              <div className="step-icon"><FileText size={22} /></div>
              <h3>Share Vehicle &amp; Part</h3>
              <p>Enter your vehicle year, make, model, and the part you need in our 30-second quote form.</p>
            </div>
            <div className="step-card">
              <span className="step-badge">2</span>
              <div className="step-icon"><ShieldCheck size={22} /></div>
              <h3>We Verify Exact Fitment</h3>
              <p>Our parts specialists match the exact OEM unit from 2,000+ US yards and send your best price.</p>
            </div>
            <div className="step-card">
              <span className="step-badge">3</span>
              <div className="step-icon"><Truck size={22} /></div>
              <h3>Free Insured US Delivery</h3>
              <p>Every order ships palletized with tracking and warranty coverage to your home or mechanic.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us (Crisp Lucide Icons, Deep Navy Contrast Band) */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow eyebrow-dark">The Affordable Automotive Advantage</span>
            <h2 className="section-title">Why Drivers &amp; Mechanics Choose Us</h2>
            <p className="section-desc">
              Built on rigorous inspection, transparent pricing, and nationwide fulfillment.
            </p>
          </div>
          <div className="why-grid">
            {WHY_ITEMS.map(({ icon: Icon, title, desc }) => (
              <div className="why-card" key={title}>
                <div className="why-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={2.2} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Makes */}
      <section className="section section-muted" id="makes">
        <div className="container">
          <div className="makes-toolbar">
            <div>
              <span className="eyebrow">All Major Brands Supported</span>
              <h2 className="section-title" style={{ marginBottom: 6 }}>Popular Makes &amp; Models</h2>
              <p className="section-desc">Tap your vehicle make to pre-fill your quote request immediately.</p>
            </div>
            <div className="search-wrap">
              <Search size={18} aria-hidden="true" />
              <input
                type="text"
                className="search-input"
                placeholder="Filter make (e.g. Ford, Toyota)..."
                aria-label="Filter vehicle makes"
                value={makeFilter}
                onChange={(e) => setMakeFilter(e.target.value)}
              />
            </div>
          </div>

          <div className="makes-grid">
            {filteredMakes.map((make) => (
              <button
                type="button"
                key={make}
                className="make-pill"
                onClick={() => scrollToForm({ make })}
              >
                <span>{make}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
          {filteredMakes.length === 0 && (
            <p className="section-footnote">
              No match for &ldquo;{makeFilter}&rdquo;. Type any make directly in the{" "}
              <button
                type="button"
                onClick={() => scrollToForm()}
                style={{ background: "none", border: "none", color: "var(--blue)", fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}
              >
                quote form above →
              </button>
            </p>
          )}
        </div>
      </section>

      {/* FAQ + Mid CTA */}
      <section className="section" id="faq">
        <div className="container">
          <div className="mid-cta">
            <div>
              <span className="mid-cta-eyebrow">Need Help With Fitment?</span>
              <h3>Have Your Year, Make &amp; Model Ready</h3>
              <p>Speak directly with our support team or request an instant compatibility check online.</p>
            </div>
            <div className="mid-cta-actions">
              <a href={`tel:${SITE.phoneHref}`} className="btn btn-emerald btn-lg">
                Call {SITE.phoneDisplay}
              </a>
              <button type="button" onClick={() => scrollToForm()} className="btn btn-primary btn-lg">
                Request Free Quote →
              </button>
            </div>
          </div>

          <div className="section-head">
            <span className="eyebrow eyebrow-emerald">Common Questions</span>
            <h2 className="section-title">Before You Request a Quote</h2>
            <p className="section-desc">
              Quick answers about OEM fitment, warranty protection, and free nationwide US shipping.
            </p>
          </div>

          <div className="faq-list">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className={`faq-item ${isOpen ? "open" : ""}`} key={item.q}>
                  <button
                    type="button"
                    className="faq-btn"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </button>
                  {isOpen && (
                    <div className="faq-panel">
                      <p>{item.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats + Bottom CTA */}
      <section className="section section-muted">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Nationwide Scale</span>
            <h2 className="section-title">{SITE.brandName}</h2>
            <p className="section-desc">
              Supplying tested used engines and transmissions across the United States from our St Joseph, MO hub.
            </p>
          </div>
          <div className="stats-grid">
            <div className="stat-card"><div className="stat-value">40k</div><div className="stat-label">Engines Sold</div></div>
            <div className="stat-card"><div className="stat-value">40,000+</div><div className="stat-label">Satisfied Customers</div></div>
            <div className="stat-card"><div className="stat-value">40M+</div><div className="stat-label">Used OEM Parts</div></div>
            <div className="stat-card"><div className="stat-value">2,000+</div><div className="stat-label">Inventory Yards</div></div>
          </div>
          <div className="mid-cta" style={{ marginBottom: 0 }}>
            <div>
              <span className="mid-cta-eyebrow">Ready to Save?</span>
              <h3>Get Your Free Engine or Transmission Quote</h3>
              <p>Takes 30 seconds — no account required. Backed by warranty and free US shipping.</p>
            </div>
            <div className="mid-cta-actions">
              <button type="button" onClick={() => scrollToForm()} className="btn btn-primary btn-lg">
                Get Free Quote Now →
              </button>
              <a href={`tel:${SITE.phoneHref}`} className="btn btn-outline-light btn-lg">
                Call {SITE.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
