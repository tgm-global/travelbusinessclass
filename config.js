/* ==========================================================================
   SITE CONFIG  -  EDIT ONLY THIS FILE
   Every page of the website reads these values automatically:
   company name, logo, address, phone, WhatsApp, email, social links,
   affiliate link and Web3Forms access key.
   ========================================================================== */
window.SITE_CONFIG = {
  // ---- Company ----
  company: "SkyClass Travels",
  tagline: "Premium Cabins. Smarter Fares.",
  logoImage: "assets/img/logo.svg",      // replace with your own logo path/URL
  year: new Date().getFullYear(),

  // ---- Contact ----
  phoneDisplay: "+1 (800) 555-0100",     // shown on the website
  phoneTel: "+18005550100",              // used in tel: links (digits and +)
  whatsappNumber: "18005550100",         // digits only, with country code, no +
  whatsappMessage: "Hello, I would like a business class fare quote.",
  email: "sales@example.com",
  address: "100 Example Avenue, Suite 200, Miami, FL 33160, USA",
  hours: "Open 24 hours a day, 7 days a week",

  // ---- Social media (leave "" to hide an icon) ----
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    x: "https://x.com/",
    linkedin: "https://www.linkedin.com/",
    youtube: "https://www.youtube.com/"
  },

  // ---- Affiliate / booking link used on every "Book / Check fares" button ----
  affiliateLink: "https://example.com/affiliate?ref=skyclass",

  // ---- Web3Forms (https://web3forms.com) - paste your access key here ----
  web3formsKey: "YOUR_WEB3FORMS_ACCESS_KEY",
  web3formsEndpoint: "https://api.web3forms.com/submit"
};
