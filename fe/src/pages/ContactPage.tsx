import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import Layout from "../components/Layout";
import ContactForm from "../components/ContactForm";
import { SITE } from "../utils/constants";

const ContactPage: React.FC = () => (
  <Layout>
    <section className="page-hero">
      <div className="container page-hero-inner">
        <span className="eyebrow eyebrow-dark">24/7 Customer Support</span>
        <h1>Need Help? Get in Touch</h1>
        <p>
          Have a question about OEM fitment, shipping, warranty, or pricing? Speak with our
          automotive specialists anytime.
        </p>
      </div>
    </section>

    <section className="section">
      <div className="container contact-grid">
        <div>
          <h2 className="section-title" style={{ fontSize: "1.75rem" }}>Contact Information</h2>
          <p className="section-desc">
            Reach out directly by phone, email, or send a message using the form.
          </p>

          <div className="contact-cards">
            <a className="contact-card" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
              <div className="contact-icon"><MapPin size={22} /></div>
              <div>
                <small>
                  St Joseph, MO Hub ({SITE.googleRating} ★ &bull; {SITE.googleReviewsCount} Google Reviews)
                </small>
                <strong>
                  {SITE.addressLine1}
                  <br />
                  {SITE.addressLine2} {SITE.addressLine3}
                </strong>
              </div>
            </a>

            <a className="contact-card" href={`tel:${SITE.phoneHref}`}>
              <div className="contact-icon"><Phone size={22} /></div>
              <div>
                <small>24/7 Phone Support</small>
                <strong>{SITE.phoneDisplay}</strong>
              </div>
            </a>

            <a className="contact-card" href={`mailto:${SITE.email}`}>
              <div className="contact-icon"><Mail size={22} /></div>
              <div>
                <small>Email Address</small>
                <strong>{SITE.email}</strong>
              </div>
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  </Layout>
);

export default ContactPage;
