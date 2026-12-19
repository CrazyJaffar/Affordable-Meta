import React, { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { postServiceEnquiryApi } from "../api/enquiry";
import { CONTACT_TOPIC_SUGGESTIONS, SITE } from "../utils/constants";
import { captureTrackingParams, trackMetaContact } from "../utils/metaPixel";

const ContactForm: React.FC = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
    _honey: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status) setStatus(null);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next.name = "Please enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email";
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid 10-digit phone";
    if (!form.service.trim()) next.service = "Tell us what you need help with";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      toast.error("Please fill in the highlighted fields");
      return;
    }

    setSubmitting(true);
    try {
      const tracking = captureTrackingParams();
      const { data } = await postServiceEnquiryApi({
        ...form,
        tracking,
        pageUrl: window.location.href,
      });
      const refId = data?.enquiry?.id || "AFF-RECEIVED";
      trackMetaContact(form.service);
      setForm({ name: "", email: "", phone: "", service: "", message: "", _honey: "" });
      setStatus({
        type: "success",
        text: `Message sent! Reference ID: ${refId}. Our specialists will reach out shortly.`,
      });
      toast.success("Message sent successfully!");
    } catch (err: any) {
      const msg =
        err?.response?.data ||
        err?.message ||
        `Unable to send right now. Please call ${SITE.phoneDisplay}.`;
      setStatus({ type: "error", text: typeof msg === "string" ? msg : "Failed to send message." });
      toast.error(typeof msg === "string" ? msg : "Failed to send message");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="lead-card">
      <div className="lead-card-top">
        <span className="lead-card-badge">Direct Email Support</span>
        <h2>Send Us a Message</h2>
        <p>Type your question or service needed — no account required.</p>
      </div>

      <form className="lead-card-body" onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          name="_honey"
          tabIndex={-1}
          autoComplete="off"
          style={{ display: "none" }}
          value={form._honey}
          onChange={(e) => update("_honey", e.target.value)}
        />

        <div className="form-grid form-grid-2">
          <div className="form-group form-group-full">
            <label className="form-label" htmlFor="c-name">
              Full Name <span className="req">*</span>
            </label>
            <input
              id="c-name"
              className={`form-input ${errors.name ? "is-invalid" : ""}`}
              type="text"
              placeholder="Your name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="c-email">
              Email Address <span className="req">*</span>
            </label>
            <input
              id="c-email"
              className={`form-input ${errors.email ? "is-invalid" : ""}`}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="c-phone">
              Phone Number <span className="req">*</span>
            </label>
            <input
              id="c-phone"
              className={`form-input ${errors.phone ? "is-invalid" : ""}`}
              type="tel"
              placeholder="(555) 123-4567"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <div className="form-group form-group-full">
            <label className="form-label" htmlFor="c-service">
              Service / Topic Needed <span className="req">*</span>
            </label>
            <input
              id="c-service"
              className={`form-input ${errors.service ? "is-invalid" : ""}`}
              type="text"
              placeholder="e.g. Engine Quote, Warranty Help, Shipping Status"
              value={form.service}
              onChange={(e) => update("service", e.target.value)}
            />
            {errors.service && <span className="field-error">{errors.service}</span>}
          </div>

          <div className="form-group form-group-full">
            <span className="quick-chips-label">Quick fill topic:</span>
            <div className="quick-chips">
              {CONTACT_TOPIC_SUGGESTIONS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  className={`quick-chip ${form.service === topic ? "active" : ""}`}
                  onClick={() => update("service", topic)}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group form-group-full">
            <label className="form-label" htmlFor="c-msg">
              Message / Vehicle Details (Optional)
            </label>
            <textarea
              id="c-msg"
              className="form-textarea"
              rows={4}
              placeholder="Include your vehicle year, make, model, or order details..."
              value={form.message}
              onChange={(e) => update("message", e.target.value)}
            />
          </div>
        </div>

        {status && (
          <div className={`form-status ${status.type}`} role="alert">
            {status.text}
          </div>
        )}

        <div className="form-submit-wrap">
          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary btn-lg btn-block"
          >
            {submitting ? (
              <>
                <Loader2 size={18} className="spin" aria-hidden="true" />
                Sending Message...
              </>
            ) : (
              "Send Message →"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
