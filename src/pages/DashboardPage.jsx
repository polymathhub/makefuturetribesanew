import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import PlatformShell, { PlatformIcon as Icon } from "../components/PlatformShell.jsx";
import { marketplaceOpportunities } from "../data/marketplaceOpportunities.js";

const hirerRequirements = marketplaceOpportunities.map((opportunity) => ({
  title: opportunity.title,
  type: `${opportunity.type} · sample`,
  category: opportunity.category,
  status: opportunity.status,
  amount: String(opportunity.responses).padStart(2, "0"),
  review: opportunity.status === "Review proposals",
}));

const dashboardData = {
  investor: {
    role: "Investor",
    description: "Your investment portfolio at a glance",
    searchPlaceholder: "Search projects",
    sectionTitle: "Portfolio",
    value: "₦48.6M",
    valueLabel: "Portfolio value",
    trend: "+6.8% this year",
    chartDescription: "Illustrative portfolio values trend upward over twelve months.",
    metrics: [
      { label: "Capital committed", value: "₦30.2M", note: "Across 4 sample projects", foot: "62% allocated", icon: "portfolio", tone: "lilac" },
      { label: "Active projects", value: "04", note: "2 milestones due this month", foot: "On track", icon: "projects", tone: "mint" },
      { label: "Distributions", value: "₦3.8M", note: "Illustrative year to date", foot: "+4.2% vs Q1", icon: "currency", tone: "cream" },
    ],
    activityTitle: "Project activity",
    activityDescription: "A sample view of recent projects and review items.",
    columns: ["Project", "Sector", "Status", "Commitment"],
    rows: [
      { title: "Coastal reclamation phase", type: "Development · sample", category: "Marine", status: "On track", amount: "₦12.4M" },
      { title: "Commercial development", type: "Real estate · sample", category: "Property", status: "Due diligence", amount: "₦8.6M", review: true },
      { title: "Regional materials supply", type: "Construction · sample", category: "Materials", status: "Review needed", amount: "₦5.2M", review: true },
      { title: "Urban access improvement", type: "Infrastructure · sample", category: "Infrastructure", status: "In delivery", amount: "₦4.0M" },
    ],
    actionEyebrow: "For your next move",
    actionTitle: "Explore projects built for the long term.",
    actionDescription: "Review Future Tribes project focus areas and start a conversation about investment opportunities.",
    actionLabel: "Explore projects",
    actionHref: "/dashboard/investor#activity",
    tableAction: "See opportunities",
    tableActionHref: "#opportunities",
  },
  hirer: {
    role: "Hirer",
    description: "Keep projects and provider responses moving",
    searchPlaceholder: "Search requirements",
    sectionTitle: "Project spend",
    value: "₦24.8M",
    valueLabel: "Illustrative active budget",
    trend: "4 projects active",
    chartDescription: "Illustrative project spend across the current delivery period.",
    metrics: [
      { label: "Open requirements", value: "04", note: "Across 4 project areas", foot: "Sample listings", icon: "projects", tone: "lilac" },
      { label: "Proposals to review", value: "03", note: "Sample response examples", foot: "Not live", icon: "portfolio", tone: "mint" },
      { label: "Active projects", value: "05", note: "Illustrative project count", foot: "2 milestones due", icon: "profile", tone: "cream" },
    ],
    activityTitle: "Open requirements",
    activityDescription: "Sample hirer postings and provider responses. No live marketplace data is connected.",
    columns: ["Requirement", "Category", "Status", "Responses"],
    rows: hirerRequirements,
    actionEyebrow: "Move a project forward",
    actionTitle: "Find the right people for the work ahead.",
    actionDescription: "Share a clear brief and connect with providers whose skills and availability fit the project.",
    actionLabel: "Post a requirement",
    actionHref: "/requirements/new",
    tableAction: "Review proposals",
    tableActionHref: "/hirer/proposals",
  },
};

function PortfolioChart({ data }) {
  return (
    <article className="dashboard-portfolio-card" data-od-component="new:PortfolioChart">
      <div className="dashboard-portfolio-top">
        <div>
          <p className="dashboard-value">{data.value}</p>
          <p className="dashboard-value-label">{data.valueLabel}</p>
        </div>
        <span className="dashboard-trend"><Icon name="trend" />{data.trend}</span>
      </div>
      <svg className="dashboard-chart" viewBox="0 0 520 126" role="img" aria-labelledby="dashboard-chart-title dashboard-chart-desc" preserveAspectRatio="none">
        <title id="dashboard-chart-title">{data.valueLabel} trend</title>
        <desc id="dashboard-chart-desc">{data.chartDescription}</desc>
        <path className="dashboard-chart-grid" d="M0 25H520M0 63H520M0 101H520" />
        <path className="dashboard-chart-area" d="M0 91 45 85 88 88 132 72 176 77 218 63 260 70 304 49 346 55 390 38 434 43 476 25 520 31V118H0Z" />
        <path className="dashboard-chart-line" d="M0 91 45 85 88 88 132 72 176 77 218 63 260 70 304 49 346 55 390 38 434 43 476 25 520 31" />
        <circle className="dashboard-chart-point" cx="476" cy="25" r="5" />
      </svg>
      <div className="dashboard-chart-caption"><span>12 months ago</span><span>6 months</span><span>Today</span></div>
    </article>
  );
}

function MetricCard({ metric }) {
  return (
    <article className={`dashboard-metric-card dashboard-metric-card--${metric.tone}`} data-od-component="new:MetricCard">
      <div>
        <p className="dashboard-metric-name">{metric.label}</p>
        <p className="dashboard-metric-number">{metric.value}</p>
        <p className="dashboard-metric-note">{metric.note}</p>
      </div>
      <div className="dashboard-metric-foot">
        <span className="dashboard-metric-icon"><Icon name={metric.icon} /></span>
        <span className="dashboard-metric-change">{metric.foot}</span>
      </div>
    </article>
  );
}

function ProjectActivity({ data, query, onQueryChange, status, onStatusChange }) {
  const statuses = [...new Set(data.rows.map((row) => row.status))];
  const rows = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    return data.rows.filter((row) => {
      const matchesQuery = Object.values(row).join(" ").toLocaleLowerCase().includes(term);
      return matchesQuery && (status === "all" || row.status === status);
    });
  }, [data.rows, query, status]);

  return (
    <article className="dashboard-activity-card" data-od-component="new:ProjectActivity">
      <div className="dashboard-activity-head">
        <h2>{data.activityTitle}</h2>
        <Link to={data.tableActionHref}>{data.tableAction}<span aria-hidden="true"> →</span></Link>
      </div>
      <p className="dashboard-data-note">{data.activityDescription}</p>
      <div className="dashboard-activity-filters">
        <label className="dashboard-filter">
          <span>Filter status</span>
          <select value={status} onChange={(event) => onStatusChange(event.target.value)}>
            <option value="all">All statuses</option>
            {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
      </div>
      {rows.length ? (
        <table>
          <thead><tr>{data.columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.title}>
                <td data-label={data.columns[0]}><span className="dashboard-project-name">{row.title}</span><span className="dashboard-project-type">{row.type}</span></td>
                <td data-label={data.columns[1]}>{row.category}</td>
                <td data-label={data.columns[2]}><span className={`dashboard-status${row.review ? " dashboard-status--review" : ""}`}>{row.status}</span></td>
                <td data-label={data.columns[3]}>{row.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="dashboard-empty-state" role="status">
          <h3>No matching items</h3>
          <p>Try a different project, category or status.</p>
          <button type="button" onClick={() => { onQueryChange(""); onStatusChange("all"); }}>Clear filters</button>
        </div>
      )}
      <span className="dashboard-sample-label">Illustrative data · not connected to a live account</span>
    </article>
  );
}

function OpportunityCard({ data }) {
  return (
    <aside className="dashboard-action-card" id="opportunities" data-od-component="new:OpportunityCard">
      <p className="dashboard-action-eyebrow">{data.actionEyebrow}</p>
      <h2>{data.actionTitle}</h2>
      <p>{data.actionDescription}</p>
      <Link className="dashboard-action-link" to={data.actionHref}>{data.actionLabel}</Link>
    </aside>
  );
}

export default function DashboardPage() {
  const { pathname } = useLocation();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const roleKey = pathname.split("/")[2];
  const data = dashboardData[roleKey];

  if (!data) {
    return (
      <main className="dashboard-invalid">
        <h1>Dashboard not found</h1>
        <p>Choose your saved account role to open the right workspace.</p>
        <Link to="/opportunities">Browse work opportunities</Link>
      </main>
    );
  }

  return (
    <PlatformShell
      roleKey={roleKey}
      role={data.role}
      pageTitle="Dashboard"
      description={data.description}
      activeNav="dashboard"
      search={(
        <label className="dashboard-search">
          <Icon name="search" />
          <input
            type="search"
            aria-label={`Search ${data.activityTitle.toLocaleLowerCase()}`}
            placeholder={data.searchPlaceholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      )}
    >
      <main className="dashboard-content" id="overview">
        <div className="dashboard-section-heading">
          <h2>{data.sectionTitle}</h2>
          <span>Illustrative · NGN</span>
        </div>
        <section className="dashboard-overview-grid" id="portfolio" aria-label={`${data.role} summary`}>
          <PortfolioChart data={data} />
          {data.metrics.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
        </section>
        <section className="dashboard-lower-grid" id="activity" aria-label={`${data.role} activity`}>
          <ProjectActivity
            data={data}
            query={query}
            onQueryChange={setQuery}
            status={status}
            onStatusChange={setStatus}
          />
          <OpportunityCard data={data} />
        </section>
      </main>
    </PlatformShell>
  );
}
