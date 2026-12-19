import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Clock, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";
import { postPartsEnquiryApi } from "../api/enquiry";
import { PART_SUGGESTIONS, POPULAR_MAKES, SITE } from "../utils/constants";
import { captureTrackingParams } from "../utils/metaPixel";

interface QuoteFormProps {
  prefillMake?: string;
  prefillPart?: string;
  headingAs?: "h1" | "h2";
  idPrefix?: string;
}

const QuoteForm: React.FC<QuoteFormProps> = ({
  prefillMake = "",
  prefillPart = "",
  headingAs = "h2",
  idPrefix = "quote",
}) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    year: "",
    make: prefillMake,
    model: "",
    part: prefillPart,
    name: "",
    email: "",
    phone: "",
    notes: "",
    _honey: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (prefillMake) {
      setForm((prev) => ({ ...prev, make: prefillMake }));
    }
  }, [prefillMake]);

  useEffect(() => {
    if (prefillPart) {
      setForm((prev) => ({ ...prev, part: prefillPart }));
    }
  }, [prefillPart]);

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (serverError) setServerError("");
  };

  const validate = () => {
    const next: Record<string, string> = {};
    const yr = parseInt(form.year.trim(), 10);
    if (!/^\d{4}$/.test(form.year.trim()) || yr < 1950 || yr > new Date().getFullYear() + 2) {
      next.year = "Enter a valid 4-digit year";
    }
    if (form.make.trim().length < 2) next.make = "Enter your vehicle make";
    if (!form.model.trim()) next.model = "Enter your vehicle model";
    if (form.part.trim().length < 2) next.part = "Enter the part you need";
    if (form.name.trim().length < 2) next.name = "Please enter your full name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) next.email = "Enter a valid email";
    if (form.phone.replace(/\D/g, "").length < 10) {
      next.phone = "Enter a valid 10-digit phone";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) {
      toast.error("Please fill in the highlighted fields");
      return;
    }

    setSubmitting(true);
    try {
      const tracking = captureTrackingParams();
      const { data } = await postPartsEnquiryApi({
        ...form,
        tracking,
        pageUrl: window.location.href,
      });

      const enquiry = data?.enquiry || { id: "AFF-RECEIVED", ...form };
      try {
        sessionStorage.setItem("aff_last_lead", JSON.stringify(enquiry));
      } catch {
        // ignore
      }

      toast.success("Quote request sent successfully!");
      navigate(`/enquiry-success?enqId=${encodeURIComponent(enquiry.id)}`);
    } catch (err: any) {
      const msg =
        err?.response?.data ||
        err?.message ||
        `Unable to send right now. Please call ${SITE.phoneDisplay}.`;
      setServerError(typeof msg === "string" ? msg : "Unable to send request right now.");
      toast.error(typeof msg === "string" ? msg : "Failed to submit quote");
    } finally {
      setSubmitting(false);
    }
  };

  const Heading = headingAs;

  return (
    <div className="lead-card" id="quote-form-anchor">
      <div className="lead-card-top">
        <span className="lead-card-badge">
          <Clock size={13} aria-hidden="true" />
          Free 30-Second Quote
        </span>
        <Heading>Find Your Part Now</Heading>
        <p>Type your vehicle details below — no login or database signup needed.</p>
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
          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-year`}>
              Year <span className="req">*</span>
            </label>
            <input
              id={`${idPrefix}-year`}
              className={`form-input ${errors.year ? "is-invalid" : ""}`}
              type="text"
              inputMode="numeric"
              maxLength={4}
              placeholder="e.g. 2018"
              value={form.year}
              onChange={(e) => update("year", e.target.value)}
            />
            {errors.year && <span className="field-error">{errors.year}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-make`}>
              Make <span className="req">*</span>
            </label>
            <input
              id={`${idPrefix}-make`}
              className={`form-input ${errors.make ? "is-invalid" : ""}`}
              type="text"
              placeholder="e.g. Ford"
              list={`${idPrefix}-makes-list`}
              value={form.make}
              onChange={(e) => update("make", e.target.value)}
            />
            {errors.make && <span className="field-error">{errors.make}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-model`}>
              Model <span className="req">*</span>
            </label>
            <input
              id={`${idPrefix}-model`}
              className={`form-input ${errors.model ? "is-invalid" : ""}`}
              type="text"
              placeholder="e.g. F-150"
              value={form.model}
              onChange={(e) => update("model", e.target.value)}
            />
            {errors.model && <span className="field-error">{errors.model}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-part`}>
              Part Needed <span className="req">*</span>
            </label>
            <input
              id={`${idPrefix}-part`}
              className={`form-input ${errors.part ? "is-invalid" : ""}`}
              type="text"
              placeholder="e.g. Engine"
              list={`${idPrefix}-parts-list`}
              value={form.part}
              onChange={(e) => update("part", e.target.value)}
            />
            {errors.part && <span className="field-error">{errors.part}</span>}
          </div>

          <div className="form-group form-group-full">
            <span className="quick-chips-label">Quick fill part:</span>
            <div className="quick-chips">
              {PART_SUGGESTIONS.slice(0, 6).map((item) => (
                <button
                  key={item}
                  type="button"
                  className={`quick-chip ${form.part === item ? "active" : ""}`}
                  onClick={() => update("part", item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="form-divider" />

        <div className="form-grid form-grid-2">
          <div className="form-group form-group-full">
            <label className="form-label" htmlFor={`${idPrefix}-name`}>
              Full Name <span className="req">*</span>
            </label>
            <input
              id={`${idPrefix}-name`}
              className={`form-input ${errors.name ? "is-invalid" : ""}`}
              type="text"
              placeholder="Your full name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => update("name", e.target.value)}
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-email`}>
              Email Address <span className="req">*</span>
            </label>
            <input
              id={`${idPrefix}-email`}
              className={`form-input ${errors.email ? "is-invalid" : ""}`}
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-phone`}>
              Phone Number <span className="req">*</span>
            </label>
            <input
              id={`${idPrefix}-phone`}
              className={`form-input ${errors.phone ? "is-invalid" : ""}`}
              type="tel"
              placeholder="(555) 123-4567"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <div className="form-group form-group-full">
            <label className="form-label" htmlFor={`${idPrefix}-notes`}>
              VIN / Engine Size / Notes (Optional)
            </label>
            <input
              id={`${idPrefix}-notes`}
              className="form-input"
              type="text"
              placeholder="e.g. 3.5L V6, AWD, or ZIP code"
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </div>
        </div>

        {serverError && (
          <div className="form-status error" role="alert">
            {serverError}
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
                Sending Request...
              </>
            ) : (
              "Get My Free Price Quote →"
            )}
          </button>
        </div>

        <div className="form-reassurance">
          <span><ShieldCheck size={14} aria-hidden="true" /> No Spam &bull; 100% Free</span>
          <span><Check size={14} aria-hidden="true" /> No Obligation</span>
          <span><Check size={14} aria-hidden="true" /> Fast Callback</span>
        </div>
      </form>

      <datalist id={`${idPrefix}-makes-list`}>
        {POPULAR_MAKES.map((m) => (
          <option key={m} value={m} />
        ))}
      </datalist>
      <datalist id={`${idPrefix}-parts-list`}>
        {PART_SUGGESTIONS.map((p) => (
          <option key={p} value={p} />
        ))}
      </datalist>
    </div>
  );
};

export default QuoteForm;
