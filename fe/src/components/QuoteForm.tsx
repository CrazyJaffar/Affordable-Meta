import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Clock, Loader2, ShieldCheck } from "lucide-react";
import { toast } from "react-toastify";
import {
  getMakesApi,
  getModelsApi,
  getPartsApi,
  getYearsApi,
  postPartsEnquiryApi,
} from "../api/enquiry";
import { SITE } from "../utils/constants";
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
  const [years, setYears] = useState<Array<{ year: string }>>([]);
  const [makes, setMakes] = useState<Array<{ make: string }>>([]);
  const [models, setModels] = useState<Array<{ model: string }>>([]);
  const [parts, setParts] = useState<Array<{ part: string }>>([]);
  const [loadingCatalog, setLoadingCatalog] = useState(true);
  const [loadingModels, setLoadingModels] = useState(false);
  const [catalogError, setCatalogError] = useState("");

  const [form, setForm] = useState({
    year: "",
    make: "",
    model: "",
    part: "",
    name: "",
    email: "",
    phone: "",
    comment: "",
    _honey: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  // Load Years, Makes & Parts from MongoDB (same APIs as Z-Web)
  useEffect(() => {
    let active = true;
    (async () => {
      setLoadingCatalog(true);
      setCatalogError("");
      try {
        const [yearsRes, makesRes, partsRes] = await Promise.all([
          getYearsApi(),
          getMakesApi(),
          getPartsApi(),
        ]);
        if (!active) return;
        setYears(Array.isArray(yearsRes.data) ? yearsRes.data : []);
        setMakes(Array.isArray(makesRes.data) ? makesRes.data : []);
        setParts(Array.isArray(partsRes.data) ? partsRes.data : []);
      } catch (err: any) {
        if (!active) return;
        const msg =
          err?.response?.data ||
          "Unable to load vehicle dropdowns. Verify MONGO_URL is configured.";
        setCatalogError(typeof msg === "string" ? msg : "Failed to load vehicle data.");
      } finally {
        if (active) setLoadingCatalog(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  // Match prefillMake against DB makes case-insensitively
  useEffect(() => {
    if (!prefillMake || !makes.length) return;
    const match = makes.find(
      (m) => String(m.make).toLowerCase() === prefillMake.toLowerCase()
    );
    if (match) {
      setForm((prev) => ({ ...prev, make: match.make, model: "" }));
    }
  }, [prefillMake, makes]);

  // Match prefillPart against DB parts case-insensitively
  useEffect(() => {
    if (!prefillPart || !parts.length) return;
    const match = parts.find((p) =>
      String(p.part).toLowerCase().includes(prefillPart.toLowerCase())
    );
    if (match) {
      setForm((prev) => ({ ...prev, part: match.part }));
    }
  }, [prefillPart, parts]);

  // Cascade Models from MongoDB whenever Make changes (same as Z-Web)
  useEffect(() => {
    if (!form.make) {
      setModels([]);
      return;
    }
    let active = true;
    (async () => {
      setLoadingModels(true);
      try {
        const res = await getModelsApi(form.make);
        if (!active) return;
        setModels(Array.isArray(res.data) ? res.data : []);
      } catch {
        if (!active) return;
        setModels([]);
        toast.error("Failed to load models for selected make");
      } finally {
        if (active) setLoadingModels(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [form.make]);

  const update = (field: string, value: string) => {
    setForm((prev) =>
      field === "make"
        ? { ...prev, make: value, model: "" }
        : { ...prev, [field]: value }
    );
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
    if (!form.year) next.year = "Please select the year";
    if (!form.make) next.make = "Please select the make";
    if (!form.model) next.model = "Please select the model";
    if (!form.name.trim()) next.name = "Please enter your name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
      next.email = "Please enter a valid email address";
    if (form.phone.replace(/\D/g, "").length < 10)
      next.phone = "Please enter a valid 10-digit phone number";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) {
      toast.error("Please fill in all required fields");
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

      toast.success("Enquiry submitted successfully");
      navigate(`/enquiry-success?enqId=${encodeURIComponent(enquiry.id)}`);
    } catch (err: any) {
      const msg =
        err?.response?.data ||
        err?.message ||
        `Unable to submit request right now. Please call ${SITE.phoneDisplay}.`;
      setServerError(typeof msg === "string" ? msg : "Unable to make request.");
      toast.error(typeof msg === "string" ? msg : "Failed to submit enquiry");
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
          Free Instant Quote
        </span>
        <Heading>Find Your Part Now</Heading>
        <p>Select your vehicle year, make, model &amp; part for exact OEM pricing.</p>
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

        {catalogError && (
          <div className="form-status error" style={{ marginTop: 0, marginBottom: 14 }} role="alert">
            {catalogError}
          </div>
        )}

        <div className="form-grid form-grid-2">
          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-year`}>
              Vehicle Year <span className="req">*</span>
            </label>
            <select
              id={`${idPrefix}-year`}
              className={`form-select ${errors.year ? "is-invalid" : ""}`}
              value={form.year}
              disabled={loadingCatalog}
              onChange={(e) => update("year", e.target.value)}
            >
              <option value="">
                {loadingCatalog ? "Loading years..." : "Select Year"}
              </option>
              {years.map(({ year }) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            {errors.year && <span className="field-error">{errors.year}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-make`}>
              Vehicle Make <span className="req">*</span>
            </label>
            <select
              id={`${idPrefix}-make`}
              className={`form-select ${errors.make ? "is-invalid" : ""}`}
              value={form.make}
              disabled={loadingCatalog}
              onChange={(e) => update("make", e.target.value)}
            >
              <option value="">
                {loadingCatalog ? "Loading makes..." : "Select Make"}
              </option>
              {makes.map(({ make }) => (
                <option key={make} value={make}>
                  {make}
                </option>
              ))}
            </select>
            {errors.make && <span className="field-error">{errors.make}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-model`}>
              Vehicle Model <span className="req">*</span>
            </label>
            <select
              id={`${idPrefix}-model`}
              className={`form-select ${errors.model ? "is-invalid" : ""}`}
              value={form.model}
              disabled={!form.make || loadingModels}
              onChange={(e) => update("model", e.target.value)}
            >
              <option value="">
                {!form.make
                  ? "Select Make First"
                  : loadingModels
                  ? "Loading models..."
                  : "Select Model"}
              </option>
              {models.map(({ model }) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
            {errors.model && <span className="field-error">{errors.model}</span>}
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor={`${idPrefix}-part`}>
              Part Needed
            </label>
            <select
              id={`${idPrefix}-part`}
              className="form-select"
              value={form.part}
              disabled={loadingCatalog}
              onChange={(e) => update("part", e.target.value)}
            >
              <option value="">
                {loadingCatalog ? "Loading parts..." : "Select Part"}
              </option>
              {parts.map(({ part }) => (
                <option key={part} value={part}>
                  {part}
                </option>
              ))}
            </select>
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
              placeholder="e.g. John Smith"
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
            <label className="form-label" htmlFor={`${idPrefix}-comment`}>
              VIN / Engine Code or Notes (Optional)
            </label>
            <textarea
              id={`${idPrefix}-comment`}
              className="form-textarea"
              rows={2}
              placeholder="e.g. 3.5L V6, AWD, or ZIP code"
              value={form.comment}
              onChange={(e) => update("comment", e.target.value)}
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
    </div>
  );
};

export default QuoteForm;
