import React from "react";
import Layout from "../components/Layout";
import { SITE } from "../utils/constants";

const PoliciesPage: React.FC = () => (
  <Layout>
    <section className="page-hero">
      <div className="container page-hero-inner">
        <span className="eyebrow eyebrow-dark">Customer Protection</span>
        <h1>Policies &amp; Guarantees</h1>
        <p>Clear guidelines covering returns, cancellations, warranty coverage, and your privacy.</p>
      </div>
    </section>

    <section className="section section-muted">
      <div className="container">
        <div className="legal-jump-nav">
          <a href="#returns" className="btn btn-outline-dark">Return &amp; Cancellation</a>
          <a href="#warranty" className="btn btn-outline-dark">Warranty Policy</a>
          <a href="#privacy" className="btn btn-outline-dark">Privacy Policy</a>
        </div>

        <div className="legal-stack">
          <article className="legal-card" id="returns">
            <h2>Return &amp; Cancellation Policy</h2>
            <p>
              {SITE.brandShort} is a place where you can buy the perfect used transmission and used
              engine for your vehicle. You have the right to cancel your order at any moment before
              obtaining our official confirmation.
            </p>
            <p>
              We want to offer rapid and effective service, so orders cannot be canceled once they
              have been verified and processed for shipping.
            </p>
            <p>
              You can process your cancellation request on weekdays, Monday to Friday, between 9:00
              AM and 6:00 PM.
            </p>
            <p>
              Our policy allows authorized returns to be accepted for the majority of our products
              within 90 calendar days of the purchaser receiving the item. The product lines from
              Kool Vue, Replacement, Bolton Premiere, Evan Fischer, Garage Pro, StyleLine, N-Dure,
              Auto Trust, 4WD Pros, and Item Auto are among those represented in this timeline.
            </p>
            <p>
              All returned items must be unopened and in their original packaging. Poorly mounted,
              poorly assembled, or user-damaged components are not returnable.
            </p>
            <p>
              {SITE.brandShort} disclaims liability for any additional costs incurred as a result of
              the installation or use of flawed or improper parts, including labor, installation,
              towing, further repair, or rental car costs. Verify all parts before installing.
            </p>
            <p>
              Please inspect all packages upon receipt and decline delivery of any broken
              components. Regardless of fault, we cannot accept liability for missing, harmed, or
              inaccurate parts after 90 calendar days.
            </p>
          </article>

          <article className="legal-card" id="warranty">
            <h2>Warranty Policy</h2>
            <p>
              Our products at {SITE.brandShort} stand for our commitment to excellence,
              dependability, and customer satisfaction.
            </p>
            <p>
              In the unlikely event an issue arises, our first line of defense is to repair or
              replace any covered damaged components. If a replacement is not feasible, we will
              reimburse the full amount charged for your order.
            </p>
            <p>
              Our warranty does not include labor costs for setting up or taking down parts, towing
              fees, rental car fees, or additional repairs needed as a result of utilizing subpar or
              incorrect components.
            </p>
          </article>

          <article className="legal-card" id="privacy">
            <h2>Privacy Policy</h2>
            <p>
              This website is operated by {SITE.brandName} (&ldquo;us&rdquo;, &ldquo;we&rdquo;, or
              &ldquo;our&rdquo;). This policy explains how we collect and use personal details you
              submit when requesting a quote or contacting our team.
            </p>
            <p>
              Submitted contact and vehicle details are used solely to locate your requested OEM
              part, verify fitment, prepare your quote, and respond to your inquiry. If you have
              questions or wish to request removal of your information, email{" "}
              <a
                href={`mailto:${SITE.email}`}
                style={{ color: "var(--accent-hover)", fontWeight: 700, textDecoration: "underline" }}
              >
                {SITE.email}
              </a>
              .
            </p>
          </article>
        </div>
      </div>
    </section>
  </Layout>
);

export default PoliciesPage;
