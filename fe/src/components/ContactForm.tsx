import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "react-toastify";
import { getServicesApi, postServiceEnquiryApi } from "../api/enquiry";
import { SITE } from "../utils/constants";
import { captureTrackingParams, trackMetaContact } from "../utils/metaPixel";

const ContactForm: React.FC = () => {
  const [services, setServices] = useState<Array<{ service: string }>>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [servicesError, setServicesError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    comment: "",
    _honey: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoadingServices(true);
      setServicesError("");
      try {
        const res = await getServicesApi();
        if (!active) return;
        setServices(Array.isArray(res.data) ? res.data : []);
      } catch (err: any) {
        if (!active) return;
        const msg =
          err?.response?.data ||
          "Unable to load services. Verify MONGO_URL is configured.";
        setServicesError(typeof msg === "string" ? msg : "Failed to load services.");
      } finally {
        if (active) setLoadingServices(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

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
    if (!form.name.trim()) next.name = "Please enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email";
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Enter a valid 10-digit phone";
    if (!form.service) next.service = "Please select a service";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      toast.error("Please fill all required fields");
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
      setForm({ name: "", email: "", phone: "", service: "", comment: "", _honey: "" });
      setStatus({
        type: "success",
        text: `Your service request has been submitted successfully! Reference ID: ${refId}`,
      });
      toast.success("Your service request has been submitted successfully");
    } catch (err: any) {
      const msg =
        err?.response?.data ||
        err?.message ||
        `Unable to send right now. Please call ${SITE.phoneDisplay}.`;
      setStatus({ type: "error", text: typeof msg === "string" ? msg : "Failed to send message." });
      toast.error(typeof msg === "string" ? msg : "Failed to post service request");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="lead-card">
      <div className="lead-card-top">
        <span className="lead-card-badge">Direct Support</span>
        <h2>Send Us a Message</h2>
        <p>Select the service you need and our team will respond promptly.</p>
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

        {servicesError && (
          <div className="form-status error" style={{ marginTop: 0, marginBottom: 14 }} role="alert">
            {servicesError}
          </div>
        )}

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
              Service Needed <span className="req">*</span>
            </label>
            <select
              id="c-service"
              className={`form-select ${errors.service ? "is-invalid" : ""}`}
              value={form.service}
              disabled={loadingServices}
              onChange={(e) => update("service", e.target.value)}
            >
              <option value="">
                {loadingServices ? "Loading services..." : "Select Service"}
              </option>
              {services.map(({ service }) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
            {errors.service && <span className="field-error">{errors.service}</span>}
          </div>

          <div className="form-group form-group-full">
            <label className="form-label" htmlFor="c-comment">
              Message / Details (Optional)
            </label>
            <textarea
              id="c-comment"
              className="form-textarea"
              rows={4}
              placeholder="Include your vehicle year, make, model, or order details..."
              value={form.comment}
              onChange={(e) => update("comment", e.target.value)}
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
