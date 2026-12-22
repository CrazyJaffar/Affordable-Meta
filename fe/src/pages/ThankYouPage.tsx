import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check } from "lucide-react";
import Layout from "../components/Layout";
import { getEnquiryApi } from "../api/enquiry";
import { SITE } from "../utils/constants";
import { trackMetaLead } from "../utils/metaPixel";

const ThankYouPage: React.FC = () => {
  const [params] = useSearchParams();
  const [lead, setLead] = useState<any>(null);
  const enqId = params.get("enqId") || lead?.id || "AFF-RECEIVED";

  useEffect(() => {
    const idParam = params.get("enqId");
    let saved: any = null;
    try {
      saved = JSON.parse(sessionStorage.getItem("aff_last_lead") || "null");
    } catch {
      saved = null;
    }
    if (saved) setLead(saved);

    if (idParam) {
      getEnquiryApi(idParam)
        .then(({ data }) => {
          if (data?.enquiry) setLead(data.enquiry);
        })
        .catch(() => {
          // keep sessionStorage fallback
        });
    }

    trackMetaLead(idParam || saved?.id || "default", saved?.part);
  }, [params]);

  return (
    <Layout showPromo={false}>
      <section className="section">
        <div className="container">
          <div className="success-card">
            <div className="success-icon" aria-hidden="true">
              <Check size={36} strokeWidth={2.6} />
            </div>
            <h1>Quote Request Received!</h1>
            <p className="section-desc" style={{ marginTop: 8 }}>
              Thank you! Our parts specialists have received your inquiry and are checking exact OEM
              availability across our 2,000+ US yard network.
            </p>

            <div className="success-ref">Reference ID: {enqId}</div>

            {lead?.year && lead?.make && (
              <div className="success-summary">
                <div>
                  <small>Vehicle</small>
                  <strong>{`${lead.year} ${lead.make} ${lead.model || ""}`}</strong>
                </div>
                <div>
                  <small>Part Requested</small>
                  <strong>{lead.part || "Auto Part"}</strong>
                </div>
                <div>
                  <small>Customer</small>
                  <strong>{lead.name || "-"}</strong>
                </div>
                <div>
                  <small>Phone</small>
                  <strong>{lead.phone || "-"}</strong>
                </div>
              </div>
            )}

            <div className="next-steps-row">
              <div className="next-step-box">
                <strong>1. Fitment Check</strong>
                <span>We verify exact OEM compatibility for your vehicle.</span>
              </div>
              <div className="next-step-box">
                <strong>2. Price &amp; Warranty Quote</strong>
                <span>We call or email your best price with free US shipping.</span>
              </div>
              <div className="next-step-box">
                <strong>3. Claim 10% Savings</strong>
                <span>Ask about 10% off with CashApp, Zelle, Chime, Venmo or PayPal.</span>
              </div>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 24 }}>
              <a href={`tel:${SITE.phoneHref}`} className="btn btn-emerald btn-lg">
                Call Now: {SITE.phoneDisplay}
              </a>
              <Link to="/" className="btn btn-outline-dark btn-lg">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ThankYouPage;
