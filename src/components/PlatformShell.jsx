import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const futureTribesLogo = new URL("../../assets/future-tribes-header-logo.png", import.meta.url).href;

const navigation = {
  freelancer: [
    { id: "dashboard", label: "Dashboard", href: "/dashboard/freelancer", icon: "dashboard" },
    { id: "work", label: "Find work", href: "/opportunities", icon: "opportunities" },
    { id: "proposals", label: "Proposals", href: "/freelancer/proposals", icon: "portfolio" },
    { id: "earnings", label: "Earnings & payouts", href: "/freelancer/earnings", icon: "currency" },
    { id: "profile", label: "My profile", href: "/profile", icon: "profile" },
  ],
  hirer: [
    { id: "dashboard", label: "Dashboard", href: "/dashboard/hirer", icon: "dashboard" },
    { id: "requirements", label: "Post a requirement", href: "/requirements/new", icon: "opportunities" },
    { id: "proposals", label: "Review proposals", href: "/hirer/proposals", icon: "portfolio" },
    { id: "projects", label: "Project activity", href: "/dashboard/hirer#activity", icon: "projects" },
  ],
  investor: [
    { id: "dashboard", label: "Dashboard", href: "/dashboard/investor", icon: "dashboard" },
    { id: "portfolio", label: "Portfolio", href: "/dashboard/investor#portfolio", icon: "portfolio" },
    { id: "projects", label: "Project activity", href: "/dashboard/investor#activity", icon: "projects" },
  ],
};

const iconPaths = {
  dashboard: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="13.5" width="7" height="7" rx="1.5" /></>,
  notifications: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
  logout: <><path d="M10 17l5-5-5-5M15 12H3" /><path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" /></>,
  portfolio: <><rect x="3" y="6" width="18" height="14" rx="2" /><path d="M8 6V4.5A1.5 1.5 0 0 1 9.5 3h5A1.5 1.5 0 0 1 16 4.5V6M3 11h18M10 11v2h4v-2" /></>,
  projects: <><path d="M4 20V11h4v9M10 20V4h4v16M16 20v-7h4v7" /></>,
  opportunities: <><path d="M12 3.5 20.5 8v8L12 20.5 3.5 16V8z" /><path d="m3.8 8.2 8.2 4.5 8.2-4.5M12 12.7v7.5" /></>,
  profile: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-3.4 3.2-5 7-5s6.3 1.6 7 5" /></>,
  currency: <><path d="M12 3v18M17 7.5c0-1.6-2-2.5-5-2.5s-5 1-5 3 1.7 2.5 5 3 5 1.3 5 3.2-1.8 3.3-5 3.3-5-1.2-5-3" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  chevron: <><path d="m4 6 4 4 4-4" /></>,
};

export function PlatformIcon({ name }) {
  const viewBox = name === "chevron" ? "0 0 16 16" : "0 0 24 24";
  return <svg viewBox={viewBox} aria-hidden="true">{iconPaths[name]}</svg>;
}

export default function PlatformShell({
  roleKey,
  role,
  pageTitle,
  description,
  activeNav,
  search,
  children,
}) {
  const roleLinks = navigation[roleKey];
  const navigate = useNavigate();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [isRailCollapsed, setIsRailCollapsed] = useState(
    () => sessionStorage.getItem("ft-dashboard-rail-collapsed") === "true",
  );

  function toggleRail() {
    const nextCollapsed = !isRailCollapsed;
    sessionStorage.setItem("ft-dashboard-rail-collapsed", String(nextCollapsed));
    setIsRailCollapsed(nextCollapsed);
  }

  function logOut() {
    sessionStorage.removeItem("ft-demo-account");
    sessionStorage.removeItem("ft-demo-role");
    navigate("/account?mode=login", { replace: true });
  }

  return (
    <div className={`dashboard-app${isRailCollapsed ? " is-rail-collapsed" : ""}`}>
      <aside className="dashboard-rail" aria-label={`${role} workspace navigation`}>
        <div className="dashboard-rail-header">
          <Link className="dashboard-brand" to={`/dashboard/${roleKey}`} aria-label={`${role} dashboard home`}>
            <img src={futureTribesLogo} alt="Future Tribes International Limited" />
          </Link>
          <button
            type="button"
            className="dashboard-rail-toggle"
            aria-label={isRailCollapsed ? "Expand navigation" : "Collapse navigation"}
            aria-expanded={!isRailCollapsed}
            aria-controls="dashboard-workspace-nav"
            title={isRailCollapsed ? "Expand navigation" : "Collapse navigation"}
            onClick={toggleRail}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="3.5" y="4" width="17" height="16" rx="2" />
              <path d="M9 4.5v15" />
            </svg>
          </button>
        </div>
        <nav className="dashboard-rail-nav" id="dashboard-workspace-nav" aria-label={`${role} workspace`}>
          <p className="dashboard-rail-heading">WORKSPACE</p>
          {roleLinks.map((item) => (
            <Link
              className="dashboard-rail-link"
              to={item.href}
              key={item.id}
              aria-label={item.label}
              title={item.label}
              aria-current={item.id === activeNav ? "page" : undefined}
            >
              <PlatformIcon name={item.icon} />
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <button className="dashboard-logout" type="button" onClick={logOut} title="Log out">
          <PlatformIcon name="logout" />
          <span>Log out</span>
        </button>
        <div className="dashboard-rail-footer">Marine · Construction · Engineering</div>
      </aside>
      <div className="dashboard-workspace">
        <header className="dashboard-topbar" id="profile">
          <div className="dashboard-page-heading">
            <h1>{pageTitle}</h1>
            {description && <p>{description}</p>}
          </div>
          <div className="dashboard-top-actions">
            {search}
            <div className="dashboard-notifications">
              <button
                type="button"
                className="dashboard-icon-button"
                aria-label={notificationsOpen ? "Close notifications" : "Open notifications"}
                aria-expanded={notificationsOpen}
                aria-controls="dashboard-notifications-panel"
                title="Notifications"
                onClick={() => setNotificationsOpen((open) => !open)}
              >
                <PlatformIcon name="notifications" />
              </button>
              {notificationsOpen && (
                <div className="dashboard-notifications-panel" id="dashboard-notifications-panel" role="status">
                  <strong>Notifications</strong>
                  <p>Notifications will appear here when available.</p>
                </div>
              )}
            </div>
            <details className="dashboard-profile">
              <summary><span className="dashboard-avatar" aria-hidden="true">AN</span><span>Ada N.</span><PlatformIcon name="chevron" /></summary>
              <div className="dashboard-profile-menu">
                <strong>Switch workspace</strong>
                <Link to="/dashboard/freelancer">Freelancer</Link>
                <Link to="/dashboard/hirer">Hirer</Link>
                <Link to="/dashboard/investor">Investor</Link>
                <Link to="/profile">My profile</Link>
              </div>
            </details>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
