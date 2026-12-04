import { useState } from "react";
import { Link } from "react-router-dom";
import PlatformShell from "../components/PlatformShell.jsx";

export default function ProfilePage() {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Preview only: profile changes are not saved to a live account.");
  }

  return (
    <PlatformShell
      roleKey="freelancer"
      role="Freelancer"
      pageTitle="My profile"
      description="Show hirers the experience and availability you bring to their projects."
      activeNav="profile"
    >
      <main className="dashboard-content platform-feature-page">
        <section className="platform-feature-heading">
          <div>
            <p className="platform-eyebrow">FREELANCER PROFILE</p>
            <h2>Make your experience easy to understand.</h2>
            <p>This editable preview helps shape your profile. It is not connected to a live account yet.</p>
          </div>
          <span className="platform-preview-badge">Preview</span>
        </section>

        <div className="platform-form-layout">
          <form className="platform-form-card" onSubmit={handleSubmit}>
            <div className="platform-form-section">
              <h3>Professional details</h3>
              <div className="platform-form-grid">
                <label>Full name<input name="name" defaultValue="Ada N." /></label>
                <label>Professional title<input name="title" defaultValue="Project professional" /></label>
                <label>Primary discipline
                  <select name="discipline" defaultValue="Project delivery">
                    <option>Project delivery</option>
                    <option>Marine & Coastal</option>
                    <option>Construction</option>
                    <option>Engineering</option>
                    <option>Materials & Procurement</option>
                  </select>
                </label>
                <label>Location<input name="location" defaultValue="Lagos, Nigeria" /></label>
                <label>Hourly rate<input name="rate" placeholder="For example, ₦15,000" /></label>
                <label>Availability
                  <select name="availability" defaultValue="Open to work">
                    <option>Open to work</option>
                    <option>Available for select projects</option>
                    <option>Not currently available</option>
                  </select>
                </label>
              </div>
              <label>About you<textarea name="about" rows="5" placeholder="Share your relevant experience, strengths and the kind of work you take on." /></label>
            </div>

            <div className="platform-form-section">
              <h3>Skills and experience</h3>
              <label>Key skills<input name="skills" defaultValue="Project coordination, Site planning, Technical review" /></label>
              <label>Relevant experience<textarea name="experience" rows="4" placeholder="Add project examples, responsibilities and outcomes." /></label>
            </div>

            {notice && <p className="platform-form-notice" role="status">{notice}</p>}
            <div className="platform-form-actions">
              <button type="submit" className="platform-primary-button">Save profile preview</button>
              <Link to="/opportunities">Browse available work</Link>
            </div>
          </form>

          <aside className="platform-aside-card">
            <h3>Profile checklist</h3>
            <p>Use a clear title and add specific examples so hirers can quickly assess your fit.</p>
            <ul>
              <li>Professional details</li>
              <li>Skills that match your work</li>
              <li>Relevant project experience</li>
              <li>Current availability</li>
            </ul>
            <div className="profile-progress platform-profile-progress" role="img" aria-label="Illustrative profile completion: 72 percent">
              <span><i /></span><strong>72% complete · sample</strong>
            </div>
          </aside>
        </div>
      </main>
    </PlatformShell>
  );
}
