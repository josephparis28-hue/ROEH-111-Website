/* ROEH 111 public site configuration. The Formspree form ID below is a public
   submission endpoint, not a private API key. It receives all three branches.
   Before real use: verify your Formspree account/inbox, send a test inquiry
   from Live Server and the published site, and review privacy.html.
   NEVER commit private API keys, passwords, or Formspree account tokens. */
window.ROEH_CONFIG = Object.freeze({
  pricing: Object.freeze({
    launch: 350,
    personal: 500,
    establish: 750,
    elevate: 1500,
    essential: 49,
    advanced: 99,
    complete: 199,
    restoreMinimum: 75,
    restoreHourly: 50,
    restoreVisit: 75,
    extraPage: 199,
    copyPage: 175,
    materialMultiplier: 1.15,
    assessment: 75,
    redesign: 500,
    updates: 50,
    troubleshooting: 65,
    development: 75,
    hosting: 100,
    seo: 150,
    drywall: 75,
    doors: 50,
    caulking: 75,
    fence: 100,
    walkthrough: 125,
    planning: 150,
    lawn: 50,
    seasonal: 75,
    restoreEssential: 39,
    restorePreventive: 79,
    restoreComplete: 149
  }),
  formEndpoint: 'https://formspree.io/f/xvkaawre', // Public Formspree POST endpoint
  businessEmail: '', // Optional verified public contact address for mailto fallback
  restoreServiceArea: 'Pampa, Texas area'
});
