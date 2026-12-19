import React from "react";
import Layout from "../components/Layout";
import { SITE } from "../utils/constants";

const TermsPage: React.FC = () => (
  <Layout>
    <section className="page-hero">
      <div className="container page-hero-inner">
        <span className="eyebrow eyebrow-dark">Service Agreement</span>
        <h1>Terms &amp; Conditions</h1>
        <p>Please review our order, cancellation, return, and delivery terms.</p>
      </div>
    </section>

    <section className="section section-muted">
      <div className="container">
        <article className="legal-card">
          <h2>Terms and Conditions</h2>
          <p>
            {SITE.brandShort} is a place where you can buy the perfect used transmission and used
            engine for your vehicle. You have the right to cancel your order at any moment before
            obtaining our official confirmation.
          </p>
          <p>
            Orders cannot be canceled once they have been verified and processed for shipping.
            Cancellation requests can be processed Monday through Friday, 9:00 AM to 6:00 PM.
          </p>
          <p>
            Authorized returns are accepted for the majority of products within 90 calendar days of
            receiving the item. Returned items must be unopened and in original packaging. Poorly
            mounted, poorly assembled, or user-damaged components are not returnable.
          </p>
          <p>
            {SITE.brandShort} disclaims liability for additional costs incurred as a result of the
            installation or use of flawed or improper parts, including labor, installation, towing,
            additional repair, or rental vehicle costs.
          </p>
          <p>
            Please inspect all packages immediately upon delivery and decline any visibly damaged
            components. Regardless of fault, we cannot accept liability for missing, harmed, or
            inaccurate parts after 90 calendar days.
          </p>
        </article>
      </div>
    </section>
  </Layout>
);

export default TermsPage;
