import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import PlatformShell, { PlatformIcon as Icon } from "../components/PlatformShell.jsx";
import { marketplaceOpportunities } from "../data/marketplaceOpportunities.js";

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const monthFormatter = new Intl.DateTimeFormat("en", { month: "long", year: "numeric" });
const fullDateFormatter = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" });
const overviewImages = {
  coastal: new URL("../../assets/marine-coastal-engineering.jpeg", import.meta.url).href,
  proposal: new URL("../../assets/marketplace-find-opportunities.jpg", import.meta.url).href,
  delivery: new URL("../../assets/marketplace-confirm-scope.jpg", import.meta.url).href,
};

export default function FreelancerOverviewPage() {
  const featuredWork = marketplaceOpportunities[0];

  return (
    <PlatformShell
      roleKey="freelancer"
      role="Freelancer"
      pageTitle="Dashboard"
      activeNav="dashboard"
    >
      <main className="dashboard-content freelancer-overview-content">
        <div className="freelancer-overview-grid">
          <section className="freelancer-welcome-card">
            <div className="freelancer-greeting-row">
              <div>
                <h2>Hello, Ada</h2>
              </div>
              <div className="freelancer-greeting-actions">
                <Link to="/opportunities">Explore work</Link>
                <Link className="freelancer-secondary-link" to="/profile">Update profile</Link>
              </div>
            </div>

            <article className="freelancer-featured-work">
              <div className="freelancer-feature-copy">
                <h3>{featuredWork.title}</h3>
                <p>{featuredWork.summary}</p>
                <div className="freelancer-feature-tags">
                  <span>{featuredWork.category}</span>
                  <span>{featuredWork.location}</span>
                  <span>{featuredWork.duration}</span>
                </div>
                <Link to="/opportunities" aria-label="Explore available work">View work</Link>
              </div>
              <img src={overviewImages.coastal} alt="Coastal engineer reviewing a marine worksite" />
            </article>
          </section>

          <CalendarPanel />

          <section className="freelancer-profile-card overview-card">
            <div className="freelancer-section-heading">
              <div><h2>Show hirers what you bring.</h2></div>
              <Icon name="profile" />
            </div>
            <p className="freelancer-card-description">A clear profile helps project teams understand your experience, skills and availability before they reach out.</p>
            <div className="freelancer-profile-preview">
              <span className="freelancer-profile-avatar">AN</span>
              <div><strong>Ada N.</strong><span>Sample · Project professional</span></div>
              <span className="freelancer-profile-preview-mark"><Icon name="profile" /></span>
            </div>
            <div className="freelancer-profile-skills">
              <span>Project coordination</span><span>Site planning</span><span>Technical review</span>
            </div>
            <Link className="freelancer-card-link" to="/profile">Review your profile</Link>
          </section>

          <section className="freelancer-toolkit" aria-labelledby="freelancer-toolkit-title">
            <div className="freelancer-section-heading">
              <div><h2 id="freelancer-toolkit-title">Useful places to start</h2></div>
            </div>
            <Link className="freelancer-toolkit-item" to="/profile">
              <span className="freelancer-toolkit-icon"><Icon name="profile" /></span>
              <span><strong>Profile essentials</strong><small>Skills, experience and availability</small></span>
            </Link>
            <Link className="freelancer-toolkit-item" to="/opportunities">
              <span className="freelancer-toolkit-icon"><Icon name="opportunities" /></span>
              <span><strong>Find project work</strong><small>Review briefs posted by hirers</small></span>
            </Link>
            <Link className="freelancer-toolkit-item" to="/freelancer/proposals">
              <span className="freelancer-toolkit-icon"><Icon name="portfolio" /></span>
              <span><strong>Proposal workspace</strong><small>Prepare a clear project response</small></span>
            </Link>
          </section>

          <section className="freelancer-next-steps overview-card">
            <div className="freelancer-section-heading">
              <div><h2>Next steps</h2></div>
              <span className="freelancer-board-menu" aria-hidden="true">···</span>
            </div>
            <p className="freelancer-card-description">Choose one practical action to move your freelance work forward.</p>
            <NextStep
              number="01"
              title="Refresh your profile"
              description="Add the skills and project examples you want hirers to see."
              href="/profile"
              linkLabel="Edit profile"
            />
            <NextStep
              number="02"
              title="Explore open briefs"
              description="Compare scope, experience needs and timelines before you pitch."
              href="/opportunities"
              linkLabel="Browse work"
            />
            <NextStep
              number="03"
              title="Prepare a proposal"
              description="Explain your approach and ask questions where scope is unclear."
              href="/freelancer/proposals"
              linkLabel="View proposals"
            />
          </section>

          <article className="freelancer-guide-card freelancer-guide-card--tip-one">
            <div>
              <h2>Make your pitch about the brief.</h2>
              <p>Connect your experience to the hirer's scope, timeline and expected deliverables.</p>
              <Link className="freelancer-card-link" to="/opportunities">Choose a brief to respond to</Link>
            </div>
            <img src={overviewImages.proposal} alt="Freelancers reviewing a project brief together" />
          </article>

          <article className="freelancer-guide-card freelancer-guide-card--tip-two" id="activity">
            <div>
              <h2>Agree the details before work begins.</h2>
              <p>Align on responsibilities, review points and how you will confirm milestones.</p>
              <Link className="freelancer-card-link" to="/freelancer/proposals">Review your project activity</Link>
            </div>
            <img src={overviewImages.delivery} alt="Professional reviewing project scope documents" />
          </article>
        </div>
        <p className="freelancer-sample-disclosure">Sample workspace content · project briefs and account activity are illustrative.</p>
      </main>
    </PlatformShell>
  );
}

function CalendarPanel() {
  const [selectedDate, setSelectedDate] = useState(() => new Date());
  const days = useMemo(() => {
    const mondayOffset = (selectedDate.getDay() + 6) % 7;
    return Array.from({ length: 7 }, (_, index) => (
      new Date(selectedDate.getFullYear(), selectedDate.getMonth(), selectedDate.getDate() - mondayOffset + index)
    ));
  }, [selectedDate]);

  function changeWeek(offset) {
    setSelectedDate((current) => new Date(
      current.getFullYear(),
      current.getMonth(),
      current.getDate() + offset * 7,
    ));
  }

  return (
    <section className="freelancer-calendar-card overview-card" aria-label="Work planning calendar">
      <div className="freelancer-calendar-heading">
        <h2>{monthFormatter.format(selectedDate)}</h2>
        <div>
          <button type="button" aria-label="Previous week" onClick={() => changeWeek(-1)}><CalendarArrow direction="previous" /></button>
          <button type="button" aria-label="Next week" onClick={() => changeWeek(1)}><CalendarArrow direction="next" /></button>
        </div>
      </div>
      <div className="freelancer-calendar-grid" role="group" aria-label="Choose a day for planning">
        {weekDays.map((day) => <span className="freelancer-calendar-weekday" key={day}>{day}</span>)}
        {days.map((day) => {
          const today = day.toDateString() === new Date().toDateString();
          const selected = day.toDateString() === selectedDate.toDateString();
          return (
            <button
              type="button"
              className={`freelancer-calendar-day${today ? " is-today" : ""}${selected ? " is-selected" : ""}`}
              key={day.toISOString()}
              aria-label={fullDateFormatter.format(day)}
              aria-pressed={selected}
              onClick={() => setSelectedDate(day)}
            >
              {day.getDate()}
            </button>
          );
        })}
      </div>
      <div className="freelancer-focus-block">
        <span className="freelancer-focus-icon"><Icon name="projects" /></span>
        <div>
          <strong>Plan a focused work block</strong>
          <p>Set aside time for a proposal, project planning or a skills refresh.</p>
          <time>{fullDateFormatter.format(selectedDate)}</time>
        </div>
      </div>
    </section>
  );
}

function NextStep({ number, title, description, href, linkLabel }) {
  return (
    <article className="freelancer-next-step">
      <span className="freelancer-next-step-number">{number}</span>
      <div>
        <h3>{title}</h3>
        <p>{description}</p>
        <Link to={href}>{linkLabel}</Link>
      </div>
    </article>
  );
}

function CalendarArrow({ direction }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={direction === "previous" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}
