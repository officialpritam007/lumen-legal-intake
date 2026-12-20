// ============================================================
// REBRAND GUIDE: edit THIS file only.
// Change the brand name, contact details, prices, catalogue,
// packages and FAQs here — the whole site updates itself.
// ============================================================
export const brand = {
  name: "Lumen", suffix: "Legal Studio",
  tagline: "Clear counsel, calm process.", city: "Hyderabad, India",
  email: "intake@lumenlegal.example", phone: "+91 90000 10005",
  currency: "\u20b9", hero: "Legal help,\nexplained\nlike a human.", lede: "A complete law-studio website with practice areas, a guided intake checker, consultation booking and transparent fixed-fee packages \u2014 ready for a buyer to make their own.",
  calc: (a:number,b:number,money:(n:number)=>string)=>`Reviewing ${a} document(s) with ${b} consultation hour(s) estimates <strong>${money(a*3500+b*2000)}</strong> as a fixed fee, confirmed before engagement.`,
};
export const categories = ["Business", "Property", "Family", "Employment"];
export const items = [{name:"Company Formation Pack",category:"Business",price:24999,blurb:"Incorporation, founders' agreement and first filings.",detail:"Incorporation, founders' agreement and first filings. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Property Title Review",category:"Property",price:14999,blurb:"Chain-of-title check with a plain-English report.",detail:"Chain-of-title check with a plain-English report. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Mutual Consent Divorce",category:"Family",price:39999,blurb:"Petition drafting, mediation support, court dates.",detail:"Petition drafting, mediation support, court dates. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Employment Contract Audit",category:"Employment",price:9999,blurb:"Offer letters and policies reviewed for risk.",detail:"Offer letters and policies reviewed for risk. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Trademark Filing",category:"Business",price:12999,blurb:"Search, filing and objection response included.",detail:"Search, filing and objection response included. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Rental Agreement Suite",category:"Property",price:4999,blurb:"Drafting, stamp guidance and registration help.",detail:"Drafting, stamp guidance and registration help. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Child Custody Consultation",category:"Family",price:7999,blurb:"Strategy session with a written action plan.",detail:"Strategy session with a written action plan. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Workplace Investigation",category:"Employment",price:49999,blurb:"Independent, documented, board-ready reporting.",detail:"Independent, documented, board-ready reporting. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."}];
export const features = [
 {
  "title": "Guided intake checker",
  "blurb": "Five questions route visitors to the right practice area."
 },
 {
  "title": "Transparent fixed fees",
  "blurb": "Packages with scope spelled out before anyone commits."
 },
 {
  "title": "Consultation booking",
  "blurb": "Choose practice area, slot and preferred language."
 },
 {
  "title": "Document checklist",
  "blurb": "Clients arrive prepared; fewer wasted meetings."
 },
 {
  "title": "Confidential by design",
  "blurb": "No case details are stored in the browser demo flow."
 },
 {
  "title": "Plain-English explainers",
  "blurb": "Guides that demystify process, timelines and costs."
 }
];
export const packages = [
 {
  "name": "First Consultation",
  "price": 1999,
  "includes": [
   "45-minute session",
   "Written summary",
   "Next-step roadmap"
  ]
 },
 {
  "name": "Document Pack",
  "price": 9999,
  "includes": [
   "Up to 3 documents",
   "48-hour turnaround",
   "One revision round"
  ]
 },
 {
  "name": "Retained Counsel",
  "price": 29999,
  "includes": [
   "Monthly advisory hours",
   "Priority response",
   "Quarterly compliance review"
  ]
 }
];
export const faqs = [
 {
  "q": "Is the intake checker legal advice?",
  "a": "No \u2014 it routes enquiries; advice begins after engagement."
 },
 {
  "q": "How do I rebrand Lumen?",
  "a": "Firm name, lawyers, fees and areas are all in src/data.ts."
 },
 {
  "q": "Are consultations confidential?",
  "a": "Yes, and the site states the confidentiality commitment clearly."
 },
 {
  "q": "Can fees be shown in another currency?",
  "a": "Yes \u2014 currency is a single data setting."
 },
 {
  "q": "Do you offer virtual meetings?",
  "a": "Booking includes video, phone and in-person options."
 }
];
