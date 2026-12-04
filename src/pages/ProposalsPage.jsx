import { useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import PlatformShell from "../components/PlatformShell.jsx";
import { marketplaceOpportunities } from "../data/marketplaceOpportunities.js";

const sampleProposals = [
  { id: "proposal-coastal", name: "Ada N.", role: "Coastal survey specialist", jobId: "coastal-survey-package", amount: "By proposal", status: "In review" },
  { id: "proposal-site", name: "Kelechi O.", role: "Site delivery coordinator", jobId: "site-preparation-works", amount: "₦560K", status: "Shortlisted" },
  { id: "proposal-engineering", name: "Mina T.", role: "Engineering consultant", jobId: "engineering-design-review", amount: "₦380K", status: "New" },
];

export default function ProposalsPage() {
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const isHirer = pathname.startsWith("/hirer/");

  if (isHirer) return <HirerProposals />;

  const jobId = searchParams.get("job");
  const selectedJob = marketplaceOpportunities.find((opportunity) => opportunity.id === jobId);

  if (jobId) {
    return selectedJob
      ? <ProposalDraft opportunity={selectedJob} />
      : <InvalidJobDraft />;
  }

  return <FreelancerProposals />;
}

function ProposalDraft({ opportunity }) {
  const [notice, setNotice] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Preview only: your proposal has not been sent to the hirer.");
  }

  return (
    <PlatformShell
      roleKey="freelancer"
      role="Freelancer"
      pageTitle="Prepare a proposal"
      description="Review the brief and draft how you would approach this project."
      activeNav="proposals"
    >
      <main className="dashboard-content platform-feature-page">
        <section className="platform-feature-heading">
          <div>
            <p className="platform-eyebrow">SAMPLE JOB BRIEF</p>
            <h2>{opportunity.title}</h2>
            <p>{opportunity.category} · {opportunity.location} · {opportunity.rate}</p>
          </div>
          <span className="platform-preview-badge">Not submitted</span>
        </section>

        <div className="platform-form-layout">
          <form className="platform-form-card" onSubmit={handleSubmit}>
            <div className="platform-form-section">
              <h3>Your proposal draft</h3>
              <label>How would you approach this work?<textarea name="approach" rows="7" required placeholder="Describe relevant experience, your proposed approach and key questions for the hirer." /></label>
              <div className="platform-form-grid">
                <label>Proposed rate or amount<input name="amount" required placeholder="Enter your proposed rate" /></label>
                <label>Availability or timeline<input name="timeline" placeholder="When can you start and how long will it take?" /></label>
              </div>
            </div>
            {notice && <p className="platform-form-notice" role="status">{notice}</p>}
            <div className="platform-form-actions">
              <button type="submit" className="platform-primary-button">Preview proposal</button>
              <Link to="/opportunities">Back to available work</Link>
            </div>
          </form>
          <aside className="platform-aside-card">
            <h3>Project brief</h3>
            <p>{opportunity.summary}</p>
            <p><strong>Scope:</strong> {opportunity.scope}</p>
            <p><strong>Experience:</strong> {opportunity.experience}</p>
            <p className="platform-sample-note">Illustrative sample listing. No proposal will be delivered.</p>
          </aside>
        </div>
      </main>
    </PlatformShell>
  );
}

function InvalidJobDraft() {
  return (
    <PlatformShell
      roleKey="freelancer"
      role="Freelancer"
      pageTitle="Proposal brief unavailable"
      description="That sample project could not be found."
      activeNav="proposals"
    >
      <main className="dashboard-content platform-feature-page">
        <section className="platform-empty-state">
          <h2>We couldn't find that job brief.</h2>
          <p>Choose an available work listing to prepare a proposal preview.</p>
          <Link className="platform-primary-button" to="/opportunities">Browse available work</Link>
        </section>
      </main>
    </PlatformShell>
  );
}

function FreelancerProposals() {
  return (
    <PlatformShell
      roleKey="freelancer"
      role="Freelancer"
      pageTitle="My proposals"
      description="Keep track of your proposal activity and draft responses to sample briefs."
      activeNav="proposals"
    >
      <main className="dashboard-content platform-feature-page">
        <section className="platform-feature-heading">
          <div>
            <p className="platform-eyebrow">FREELANCER WORKSPACE</p>
            <h2>Proposal activity</h2>
            <p>These are illustrative examples, not submissions from a live account.</p>
          </div>
          <Link className="platform-primary-button" to="/opportunities">Find work</Link>
        </section>
        <section className="platform-table-card">
          <div className="platform-list-heading"><h3>Sample proposals</h3><span>3 examples</span></div>
          {sampleProposals.map((proposal) => {
            const job = marketplaceOpportunities.find((opportunity) => opportunity.id === proposal.jobId);
            return (
              <article className="platform-list-row" key={proposal.id}>
                <div><h4>{job?.title ?? "Project brief"}</h4><p>{proposal.amount} · {job?.posted ?? ""}</p></div>
                <span className="platform-status-pill">{proposal.status}</span>
                <Link to={`/freelancer/proposals?job=${encodeURIComponent(proposal.jobId)}`}>Open brief</Link>
              </article>
            );
          })}
        </section>
      </main>
    </PlatformShell>
  );
}

function HirerProposals() {
  const [shortlisted, setShortlisted] = useState([]);
  const [filter, setFilter] = useState("all");
  const visibleProposals = sampleProposals.filter((proposal) => {
    if (filter === "shortlisted") return shortlisted.includes(proposal.id);
    if (filter === "new") return !shortlisted.includes(proposal.id) && proposal.status === "New";
    return true;
  });

  return (
    <PlatformShell
      roleKey="hirer"
      role="Hirer"
      pageTitle="Review proposals"
      description="Compare sample responses against your requirements and project scope."
      activeNav="proposals"
    >
      <main className="dashboard-content platform-feature-page">
        <section className="platform-feature-heading">
          <div>
            <p className="platform-eyebrow">HIRER WORKSPACE</p>
            <h2>Find the right fit for your project.</h2>
            <p>Sample proposals are provided to preview this workflow. No real freelancers have applied.</p>
          </div>
          <Link className="platform-primary-button" to="/requirements/new">Post a requirement</Link>
        </section>

        <section className="platform-table-card">
          <div className="platform-list-heading">
            <div><h3>Sample responses</h3><p>Review and shortlist examples locally.</p></div>
            <label className="platform-inline-filter">
              <span className="sr-only">Filter proposals</span>
              <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option value="all">All proposals</option>
                <option value="new">New</option>
                <option value="shortlisted">Shortlisted</option>
              </select>
            </label>
          </div>
          {visibleProposals.map((proposal) => {
            const job = marketplaceOpportunities.find((opportunity) => opportunity.id === proposal.jobId);
            const isShortlisted = shortlisted.includes(proposal.id);
            return (
              <article className="platform-hirer-proposal" key={proposal.id}>
                <div className="platform-proposal-avatar" aria-hidden="true">{proposal.name.split(" ").map((part) => part[0]).join("")}</div>
                <div className="platform-hirer-proposal-details">
                  <div className="platform-proposal-title-row">
                    <div><h4>{proposal.name}</h4><p>{proposal.role}</p></div>
                    <span className="platform-status-pill">{isShortlisted ? "Shortlisted" : proposal.status}</span>
                  </div>
                  <p className="platform-proposal-job">{job?.title} · {proposal.amount}</p>
                  <p className="platform-sample-note">Illustrative sample response; no application was submitted.</p>
                </div>
                <button
                  type="button"
                  className={isShortlisted ? "platform-secondary-button is-selected" : "platform-secondary-button"}
                  aria-pressed={isShortlisted}
                  onClick={() => setShortlisted((current) => isShortlisted
                    ? current.filter((id) => id !== proposal.id)
                    : [...current, proposal.id])}
                >
                  {isShortlisted ? "Remove shortlist" : "Shortlist"}
                </button>
              </article>
            );
          })}
          {visibleProposals.length === 0 && (
            <div className="platform-empty-state compact"><h4>No proposals in this view</h4><p>Change the filter or review all sample responses.</p></div>
          )}
        </section>
      </main>
    </PlatformShell>
  );
}
