import { useState } from "react";
import { Link } from "react-router-dom";
import PlatformShell from "../components/PlatformShell.jsx";

export default function RequirementPage() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Preview only: this requirement has not been published or sent to freelancers.");
  }

  return (
    <PlatformShell
      roleKey="hirer"
      role="Hirer"
      pageTitle="Post a requirement"
      description="Create a clear project brief to help the right professionals understand your needs."
      activeNav="requirements"
    >
      <main className="dashboard-content platform-feature-page">
        <section className="platform-feature-heading">
          <div>
            <p className="platform-eyebrow">HIRER WORKSPACE</p>
            <h2>Tell professionals what your project needs.</h2>
            <p>Draft a sample requirement. Publishing and freelancer matching are not connected yet.</p>
          </div>
          <span className="platform-preview-badge">Draft preview</span>
        </section>

        <div className="platform-form-layout">
          <form className="platform-form-card" onSubmit={handleSubmit}>
            <div className="platform-form-section">
              <h3>Project overview</h3>
              <div className="platform-form-grid">
                <label>Requirement title<input name="title" required placeholder="For example, coastal survey support" /></label>
                <label>Project area
                  <select name="category" defaultValue="">
                    <option value="" disabled>Select a project area</option>
                    <option>Marine & Coastal</option>
                    <option>Construction</option>
                    <option>Engineering</option>
                    <option>Materials & Procurement</option>
                    <option>Project Delivery</option>
                  </select>
                </label>
                <label>Location<input name="location" placeholder="City, country or remote" /></label>
                <label>Engagement type
                  <select name="engagement" defaultValue="Freelance contract">
                    <option>Freelance contract</option>
                    <option>Project contract</option>
                    <option>Supply contract</option>
                    <option>Consultancy</option>
                  </select>
                </label>
                <label>Budget or rate<input name="budget" placeholder="Add a range or choose by proposal" /></label>
                <label>Expected timeline<input name="timeline" placeholder="For example, 1–3 months" /></label>
              </div>
              <label>Project brief<textarea name="brief" rows="6" required placeholder="Describe the work, deliverables, requirements and how to express interest." /></label>
              <label>Experience or qualifications<textarea name="qualifications" rows="4" placeholder="Describe the experience or qualifications that would help." /></label>
            </div>

            {notice && <p className="platform-form-notice" role="status">{notice}</p>}
            <div className="platform-form-actions">
              <button type="submit" className="platform-primary-button">Preview requirement</button>
              <Link to="/hirer/proposals">Review proposals</Link>
            </div>
          </form>

          <aside className="platform-aside-card">
            <h3>A useful brief includes</h3>
            <p>Give potential providers enough context to decide whether they can deliver.</p>
            <ul>
              <li>Specific deliverables and scope</li>
              <li>Location, timing and access details</li>
              <li>Budget or proposal expectations</li>
              <li>Required skills, equipment or credentials</li>
            </ul>
            <Link to="/dashboard/hirer">Back to hirer overview</Link>
          </aside>
        </div>
      </main>
    </PlatformShell>
  );
}
