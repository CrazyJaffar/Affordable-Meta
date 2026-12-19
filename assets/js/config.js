/**
 * CENTRAL SITE CONFIGURATION
 * Update your email, phone, address, form provider, or Meta Pixel ID here
 * and every page on the website updates automatically.
 */
window.SITE_CONFIG = {
  // Brand Details
  brandShort: "Affordable",
  brandName: "Affordable Used Engines & Transmissions",
  brandTagline: "Certified OEM Used Engines & Transmissions",
  websiteDisplay: "affordableusedengine.us",
  websiteUrl: "https://affordableusedengine.us/",

  // Contact Details (copied from Z-Web — update anytime)
  phoneDisplay: "(912) 452-2838",
  phoneHref: "+19124522838",
  email: "affordableautomotivellcc@gmail.com",

  // Address & Maps
  addressLine1: "Affordable Automotive Specialists",
  addressLine2: "1206 Grand Ave,",
  addressLine3: "St Joseph, MO 64505",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=1206+Grand+Ave+St+Joseph+MO+64505",

  // Social Proof & Hours
  googleRating: "4.5",
  googleReviewsCount: "1,763",
  hoursShort: "Mon–Fri: 9 AM – 6 PM EST",
  hoursDetail: "Order & Cancellation Desk: Mon–Fri, 9:00 AM – 6:00 PM • 24/7 Quote Requests",

  // Form-to-Email Delivery (NO backend / NO MongoDB / NO third-party form site!)
  // Provider options:
  //   "appsscript" -> Direct to YOUR Gmail via Google Apps Script Web App (default, 100% yours!)
  //   "formsubmit" -> Free via https://formsubmit.co
  //   "web3forms"  -> Free via https://web3forms.com (requires web3formsAccessKey)
  //   "formspree"  -> Free via https://formspree.io (requires formspreeEndpoint)
  formProvider: "appsscript",
  leadEmail: "affordableautomotivellcc@gmail.com",
  // Google Apps Script Web App URL (sends directly via your Gmail account)
  appsScriptUrl:
    "https://script.google.com/macros/s/AKfycby-Csw0KB1uVwVhdYO1iT3ucZAlFARjWLSpUZMkPNF-oPBJFSWvHTmPAelc9IWmN3opCw/exec",
  // Optional: comma-separated CC emails (used by FormSubmit; for Apps Script set BCC_EMAILS inside the script)
  ccEmails: "",
  // Only needed if formProvider === "web3forms"
  web3formsAccessKey: "",
  // Only needed if formProvider === "formspree"
  formspreeEndpoint: "",

  // Meta (Facebook / Instagram) Pixel ID
  // Paste your numeric Pixel ID here (e.g. "1234567890123456") to enable tracking.
  // Automatically tracks: PageView, Lead (form submit / thank-you), Contact (phone/email click).
  metaPixelId: "",

  // Popular Vehicle Makes (click-to-prefill in the quote form)
  popularMakes: [
    "ACURA",
    "AUDI",
    "BMW",
    "BUICK",
    "CADILLAC",
    "CHEVROLET",
    "CHRYSLER",
    "DODGE",
    "FIAT",
    "FORD",
    "GMC",
    "HONDA",
    "HUMMER",
    "HYUNDAI",
    "INFINITI",
    "ISUZU",
    "JAGUAR",
    "JEEP",
    "KIA",
    "LAND ROVER",
    "LEXUS",
    "LINCOLN",
    "MAZDA",
    "MERCEDES-BENZ",
    "MERCURY",
    "MINI",
    "MITSUBISHI",
    "NISSAN",
    "OLDSMOBILE",
    "PONTIAC",
    "PORSCHE",
    "SAAB",
    "SATURN",
    "SCION",
    "SMART",
    "SUBARU",
    "SUZUKI",
    "TESLA",
    "TOYOTA",
    "VOLKSWAGEN",
    "VOLVO"
  ]
};
