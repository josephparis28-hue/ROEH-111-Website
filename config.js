/* ROEH 111 public site configuration. The Formspree form ID below is a public
   submission endpoint, not a private API key. It receives all three branches.
   Before real use: verify your Formspree account/inbox, send a test inquiry
   from Live Server and the published site, and review privacy.html.
   NEVER commit private API keys, passwords, or Formspree account tokens. */
window.ROEH_CONFIG = Object.freeze({
  pricing: Object.freeze({launch:350, personal:500, establish:750, elevate:1500, essential:49, advanced:99, complete:199, restoreMinimum:75, restoreHourly:50, restoreVisit:75, extraPage:199, copyPage:175, materialMultiplier:1.15}),
  formEndpoint: "https://formspree.io/f/xvkaawre", // Public Formspree POST endpoint
  businessEmail: "", // Optional verified public contact address for mailto fallback
  restoreServiceArea: "Pampa, Texas region — verify service availability before publishing"
});
