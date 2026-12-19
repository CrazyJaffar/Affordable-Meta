import React from "react";
import { useSearchParams } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import ASSETS from "../assets";
import Layout from "../components/Layout";
import QuoteForm from "../components/QuoteForm";
import { SITE } from "../utils/constants";

const QuotePage: React.FC = () => {
  const [params] = useSearchParams();
  const make = params.get("make") || "";
  const part = params.get("part") || "";

  return (
    <Layout>
      <section className="section">
        <div className="container quote-page-grid">
          <QuoteForm prefillMake={make} prefillPart={part} headingAs="h1" idPrefix="qpage" />

          <div>
            <span className="eyebrow">Fast OEM Part Sourcing</span>
            <h2 className="section-title">Rev Up Your Ride With Genuine Used OEM Parts</h2>
            <p className="section-desc">
              Submit your vehicle details and our specialists will confirm availability and exact
              pricing right away — no login or account required.
            </p>

            <ul className="info-benefits">
              <li><CheckCircle2 size={20} aria-hidden="true" /><span>Tested &amp; certified OEM parts</span></li>
              <li><CheckCircle2 size={20} aria-hidden="true" /><span>Long-term warranty protection</span></li>
              <li><CheckCircle2 size={20} aria-hidden="true" /><span>Free shipping anywhere in the USA</span></li>
              <li><CheckCircle2 size={20} aria-hidden="true" /><span>Save 10% on CashApp, Zelle, Chime, Venmo &amp; PayPal</span></li>
            </ul>

            <a href={`tel:${SITE.phoneHref}`} className="btn btn-dark btn-lg btn-block">
              Need Help? Call {SITE.phoneDisplay}
            </a>

            <div className="guarantee-box">
              <img src={ASSETS.guarantee} alt="100% Quality Guarantee" loading="lazy" />
              <div>
                <h3 style={{ fontSize: "1.05rem", marginBottom: 4 }}>100% Quality Guarantee</h3>
                <p style={{ fontSize: "0.88rem", color: "var(--text-muted)" }}>
                  Every qualifying OEM unit is inspected before shipment and backed by warranty protection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default QuotePage;
