import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PlatformShell from "../components/PlatformShell.jsx";
import { marketplaceOpportunities } from "../data/marketplaceOpportunities.js";

const tabs = [
  { id: "matches", label: "Best matches" },
  { id: "recent", label: "Most recent" },
  { id: "saved", label: "Saved jobs" },
  { id: "invites", label: "Invites" },
];

export default function OpportunitiesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [activeTab, setActiveTab] = useState("matches");
  const [savedIds, setSavedIds] = useState([]);
  const [dismissedIds, setDismissedIds] = useState([]);
  const [lastDismissed, setLastDismissed] = useState(null);
  const [showNotice, setShowNotice] = useState(true);
  const categories = [...new Set(marketplaceOpportunities.map((opportunity) => opportunity.category))];

  const opportunities = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    let items = marketplaceOpportunities.filter((opportunity) => {
      const matchesQuery = Object.values(opportunity).join(" ").toLocaleLowerCase().includes(term);
      const matchesCategory = category === "all" || opportunity.category === category;
      const matchesTab = activeTab === "invites"
        ? opportunity.invited
        : activeTab === "saved"
          ? savedIds.includes(opportunity.id)
          : true;
      return matchesQuery
        && matchesCategory
        && matchesTab
        && !dismissedIds.includes(opportunity.id);
    });

    if (activeTab === "recent") {
      items = [...items].sort((a, b) => a.postedAt - b.postedAt);
    }

    return items;
  }, [activeTab, category, dismissedIds, query, savedIds]);

  const toggleSaved = (id) => {
    setSavedIds((current) => current.includes(id)
      ? current.filter((savedId) => savedId !== id)
      : [...current, id]);
  };

  const dismissOpportunity = (opportunity) => {
    setDismissedIds((current) => [...current, opportunity.id]);
    setLastDismissed(opportunity);
  };

  const undoDismiss = () => {
    if (!lastDismissed) return;
    setDismissedIds((current) => current.filter((id) => id !== lastDismissed.id));
    setLastDismissed(null);
  };

  return (
    <PlatformShell
      roleKey="freelancer"
      role="Freelancer"
      pageTitle="Find work"
      description="Explore project briefs posted by hirers across the Future Tribes network."
      activeNav="work"
    >
      <main className="dashboard-content opportunities-app-content">
        <section className="opportunity-promo">
          <div>
            <p className="opportunity-promo-eyebrow">YOUR NEXT PROJECT STARTS HERE</p>
            <h2>Find work that moves real projects forward.</h2>
            <p>Browse sample briefs across marine, construction, engineering and project delivery.</p>
            <Link to="/profile">Strengthen your profile <span aria-hidden="true">→</span></Link>
          </div>
          <div className="opportunity-promo-art" aria-hidden="true">
            <span>FUTURE TRIBES</span>
            <strong>PROJECT<br />NETWORK</strong>
          </div>
        </section>

        {showNotice && (
          <aside className="opportunity-notice">
            <span className="opportunity-notice-mark" aria-hidden="true">i</span>
            <p>Sample hirer briefs are shown here. Live listings and proposal delivery are not connected yet.</p>
            <Link to="/freelancer/proposals">View proposal activity</Link>
            <button type="button" aria-label="Dismiss sample listings notice" onClick={() => setShowNotice(false)}>×</button>
          </aside>
        )}

        <div className="opportunities-dashboard-layout">
          <section className="opportunities-feed" aria-label="Available work">
            <div className="opportunities-search-row">
              <label className="opportunities-job-search">
                <span className="sr-only">Search jobs</span>
                <input
                  type="search"
                  placeholder="Search jobs, skills or locations"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </label>
              <label className="opportunities-category-filter">
                <span className="sr-only">Filter by project area</span>
                <select value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option value="all">All project areas</option>
                  {categories.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
              </label>
            </div>

            <div className="opportunities-tab-row" role="group" aria-label="Job list views">
              {tabs.map((tab) => (
                <button
                  type="button"
                  aria-pressed={activeTab === tab.id}
                  className={activeTab === tab.id ? "is-active" : ""}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}{tab.id === "saved" && savedIds.length > 0 ? ` (${savedIds.length})` : ""}
                </button>
              ))}
              <span className="opportunities-result-count" aria-live="polite">
                {opportunities.length} sample {opportunities.length === 1 ? "job" : "jobs"}
              </span>
            </div>

            {lastDismissed && (
              <p className="opportunity-dismissed-note" role="status">
                “{lastDismissed.title}” removed from your list.
                <button type="button" onClick={undoDismiss}>Undo</button>
              </p>
            )}

            {opportunities.length ? (
              <div className="opportunities-list">
                {opportunities.map((opportunity) => (
                  <article className="opportunity-listing" key={opportunity.id}>
                    <div className="opportunity-listing-top">
                      <p>
                        <span>{opportunity.posted}</span>
                        <span aria-hidden="true">·</span>
                        <span>Proposals: {opportunity.responses}</span>
                      </p>
                      <div className="opportunity-card-actions">
                        <button
                          type="button"
                          className="opportunity-icon-button"
                          aria-label={`Not interested in ${opportunity.title}`}
                          title="Not interested"
                          onClick={() => dismissOpportunity(opportunity)}
                        >
                          <OpportunityIcon name="thumbs-down" />
                        </button>
                      <button
                        type="button"
                        className={`opportunity-icon-button opportunity-save${savedIds.includes(opportunity.id) ? " is-saved" : ""}`}
                        aria-label={`${savedIds.includes(opportunity.id) ? "Remove saved job" : "Save job"}: ${opportunity.title}`}
                        title={savedIds.includes(opportunity.id) ? "Remove saved job" : "Save job"}
                        aria-pressed={savedIds.includes(opportunity.id)}
                        onClick={() => toggleSaved(opportunity.id)}
                      >
                        <OpportunityIcon name="heart" />
                      </button>
                      </div>
                    </div>
                    <div className="opportunity-listing-heading">
                      <div>
                        <h2>{opportunity.title}</h2>
                        <p className="opportunity-category">{opportunity.category} · {opportunity.type}</p>
                      </div>
                      <span className="opportunity-status">{opportunity.status}</span>
                    </div>
                    <p className="opportunity-summary">{opportunity.summary}</p>
                    <div className="opportunity-job-facts">
                      <span>{opportunity.rate}</span>
                      <span>{opportunity.experienceLevel}</span>
                      <span>Est. Time: {opportunity.duration}</span>
                      <span>{opportunity.workload}</span>
                    </div>
                    <p className="opportunity-tags">
                      {opportunity.tags.map((tag) => <span key={tag}>{tag}</span>)}
                    </p>
                    <div className="opportunity-listing-footer">
                      <p>
                        <span className={`opportunity-verified${opportunity.paymentVerified ? "" : " is-unverified"}`}>
                          <OpportunityIcon name="verified" />
                          {opportunity.paymentVerified ? "Payment verified" : "Payment not verified"}
                        </span>
                        <span className="opportunity-rating"><OpportunityIcon name="star" />{opportunity.rating}</span>
                        <span className="opportunity-location"><OpportunityIcon name="location" />{opportunity.location}</span>
                      </p>
                      <div>
                        <details className="opportunity-scope">
                          <summary>View brief</summary>
                          <div>
                            <p><strong>Scope:</strong> {opportunity.scope}</p>
                            <p><strong>Relevant experience:</strong> {opportunity.experience}</p>
                            <p><strong>Posted by:</strong> {opportunity.postedBy} · illustrative sample</p>
                          </div>
                        </details>
                        <Link className="opportunity-apply" to={`/freelancer/proposals?job=${encodeURIComponent(opportunity.id)}`}>
                          Prepare proposal
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="opportunities-empty" role="status">
                <h2>{activeTab === "saved" ? "No saved jobs yet" : "No matching jobs"}</h2>
                <p>{activeTab === "saved" ? "Save a brief to keep it handy here." : "Try a different search or project area."}</p>
                <button type="button" onClick={() => { setQuery(""); setCategory("all"); setActiveTab("matches"); }}>
                  Browse all work
                </button>
              </div>
            )}
          </section>

          <aside className="opportunities-side-rail" aria-label="Freelancer account">
            <section className="opportunities-side-card profile-summary-card">
              <div className="profile-summary-top">
                <span className="profile-summary-avatar" aria-hidden="true">AN</span>
                <div><strong>Ada N.</strong><span>Sample profile · Project professional</span></div>
              </div>
              <div className="profile-visibility"><span>Profile visibility</span><strong>Preview only</strong></div>
              <Link to="/profile">Complete your profile</Link>
              <div className="profile-progress" role="img" aria-label="Illustrative profile completion: 72 percent">
                <span><i /></span><strong>72% complete</strong>
              </div>
            </section>

            <section className="opportunities-side-card">
              <h2>Build trust with hirers</h2>
              <p>Keep your skills, experience and work samples up to date to help hirers assess your fit.</p>
              <Link to="/profile">Review your profile <span aria-hidden="true">→</span></Link>
            </section>

            <section className="opportunities-side-card availability-card">
              <h2>Availability</h2>
              <AvailabilityToggle label="Ready for work" />
              <AvailabilityToggle label="Open to invitations" />
              <p className="platform-sample-note">Controls are local previews only.</p>
            </section>

            <section className="opportunities-side-card credits-card">
              <h2>Proposal activity</h2>
              <p><strong>03</strong> sample proposals in review</p>
              <Link to="/freelancer/proposals">View proposals</Link>
            </section>
          </aside>
        </div>
      </main>
    </PlatformShell>
  );
}

function AvailabilityToggle({ label }) {
  const [enabled, setEnabled] = useState(false);

  return (
    <div className="availability-toggle-row">
      <span>{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={enabled}
        aria-label={label}
        onClick={() => setEnabled((current) => !current)}
      >
        <span>{enabled ? "On" : "Off"}</span>
      </button>
    </div>
  );
}

function OpportunityIcon({ name }) {
  const paths = {
    "thumbs-down": (
      <>
        <path d="M17 14V2" />
        <path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4.3l-4.4 8.6A2 2 0 0 1 9 18.12Z" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    ),
    verified: (
      <>
        <path d="m12 2.5 2.2 1.4 2.6-.3.9 2.4 2.4.9-.3 2.6 1.4 2.2-1.4 2.2.3 2.6-2.4.9-.9 2.4-2.6-.3-2.2 1.4-2.2-1.4-2.6.3-.9-2.4-2.4-.9.3-2.6L2.8 12l1.4-2.2-.3-2.6 2.4-.9.9-2.4 2.6.3L12 2.5Z" fill="#2f65e9" stroke="none" />
        <path d="m8.2 12.2 2.5 2.4 5.1-5.2" stroke="#fff" strokeWidth="2" />
      </>
    ),
    star: (
      <path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.5 1.1 6.3-5.6-3-5.6 3 1.1-6.3-4.6-4.5 6.3-.9L12 2.8Z" />
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  };

  return <svg className={`opportunity-icon opportunity-icon--${name}`} viewBox="0 0 24 24" aria-hidden="true">{paths[name]}</svg>;
}
