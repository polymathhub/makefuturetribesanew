
import { Link } from "react-router-dom";

export default function HowItWorksWorkFindOpportunitiesPage() {
  return (
    <>
      <main> <section className="page-hero"><div className="wrap"><p className="eyebrow">For finding work · Step 2</p><h1>Explore jobs and contracts.</h1><p className="intro">Find opportunities that suit the way you work, whether you provide equipment, specialist freelance services or work as part of a contractor team.</p><Link className="cta" to="/opportunities">Browse available work</Link></div></section> <section className="detail-section"><div className="wrap content-grid"><div className="steps"> <article className="step"><span className="step-number">01</span><div><h2>Read the requirement carefully</h2><p>Understand the requested outcome, location, timing, capability, equipment and any site or service conditions.</p></div></article> <article className="step"><span className="step-number">02</span><div><h2>Check that the fit is right</h2><p>Consider your availability, experience, capacity, operating area and the terms you would need to deliver the work.</p></div></article> <article className="step"><span className="step-number">03</span><div><h2>Respond with a relevant offer</h2><p>Explain how you can meet the need, include a realistic schedule and terms, and ask questions if any part of the scope is unclear.</p></div></article> </div><aside className="side-promo"><div className="side-card"><h2>Focus on the right opportunity</h2><p>A tailored response makes your relevant experience and practical availability clear to the client.</p></div><a className="cta" href="mailto:ft2020inc@gmail.com?subject=Finding%20work%20and%20contracts">Tell us what you do </a></aside></div></section> </main>
    </>
  );
}
