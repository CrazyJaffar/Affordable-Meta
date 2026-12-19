import React from "react";
import { Link } from "react-router-dom";
import { Headphones, ShieldCheck, Truck } from "lucide-react";
import ASSETS from "../assets";
import Layout from "../components/Layout";
import { SITE } from "../utils/constants";

const AboutPage: React.FC = () => (
  <Layout>
    <section className="page-hero">
      <div className="container page-hero-inner">
        <span className="eyebrow eyebrow-dark">About {SITE.brandShort}</span>
        <h1>Quality Used OEM Auto Parts Backed by Real Expertise</h1>
        <p>
          We are dedicated to providing top-quality used auto parts for cars, trucks, vans, and
          SUVs — backed by competitive pricing and solid warranty protection.
        </p>
      </div>
    </section>

    <section className="section section-muted">
      <div className="container pillars-grid">
        <div className="pillar-card">
          <div className="pillar-icon"><ShieldCheck size={24} /></div>
          <h3>Unbeatable Warranty</h3>
          <p>Every qualifying OEM part is inspected and backed by reliable warranty protection.</p>
        </div>
        <div className="pillar-card">
          <div className="pillar-icon"><Truck size={24} /></div>
          <h3>Nationwide Sourcing</h3>
          <p>Direct access to 2,000+ inventory yards with thousands of inspected engines &amp; transmissions.</p>
        </div>
        <div className="pillar-card">
          <div className="pillar-icon"><Headphones size={24} /></div>
          <h3>Dedicated Specialists</h3>
          <p>Experienced representatives helping drivers and repair shops locate the exact OEM fit fast.</p>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container split-grid">
        <div className="split-copy">
          <h2>Committed to Quality, Value &amp; Ethical Service</h2>
          <p className="split-body">
            Our convenient operating hours reflect our commitment to your satisfaction. We assist
            customers Monday through Friday, and our online quote form is open 24/7.
          </p>
          <p className="split-body">
            At <strong>{SITE.brandName}</strong>, we understand that maintaining a car, truck, or
            SUV is a significant investment. We offer a wide range of tested OEM engines and
            transmissions at fair prices, without inflated dealership markups.
          </p>
          <p className="split-body">
            Our goal is to provide dependable original equipment manufacturer (OEM) parts to both
            repair businesses and everyday drivers across the United States.
          </p>
          <div className="split-actions">
            <Link to="/enquiry-form" className="btn btn-primary btn-lg">Find Your Part Now →</Link>
            <Link to="/contact" className="btn btn-outline-dark btn-lg">Contact Our Team</Link>
          </div>
        </div>
        <div className="visual-frame no-pad">
          <img src={ASSETS.about} alt="Affordable Automotive used engines warehouse" loading="lazy" />
        </div>
      </div>
    </section>
  </Layout>
);

export default AboutPage;
