import { useEffect } from "react";
import { Link } from "react-router-dom";
import pageMetadata from "../pageMetadata.json";
import { PageLayout } from "./SiteLayout";
import isDeveloperPreview from "../utils/isDeveloperPreview.js";

function DeveloperDashboardAccess() {
  return (
    <aside className="developer-dashboard-access" aria-label="Developer dashboard preview">
      <p>Developer preview <span>Sign-in not required</span></p>
      <nav aria-label="Open a dashboard">
        <Link to="/dashboard/freelancer">Freelancer</Link>
        <Link to="/dashboard/hirer">Hirer</Link>
        <Link to="/dashboard/investor">Investor</Link>
      </nav>
    </aside>
  );
}

export default function PageRoute({ component: Component, pathname }) {
  const metadata = pageMetadata[pathname] ?? pageMetadata["/"];
  const isHome = pathname === "/";
  const isAccount = pathname === "/account";
  const isDashboard = pathname.startsWith("/dashboard/");
  const isPlatformPage = isDashboard || [
    "/opportunities",
    "/freelancer/earnings",
    "/profile",
    "/requirements/new",
    "/freelancer/proposals",
    "/hirer/proposals",
  ].includes(pathname);
  const isWorkGuide = pathname.startsWith("/how-it-works/");
  let pageClassName = "expertise-page";
  if (isHome) pageClassName = "home-page";
  else if (isAccount) pageClassName = "account-page";
  else if (isPlatformPage) pageClassName = "dashboard-page";
  else if (isWorkGuide) pageClassName = "workflow-page";

  useEffect(() => {
    document.title = metadata.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.append(description);
    }
    description.content = metadata.description;
    document.body.className = pageClassName;
  }, [metadata, pageClassName]);

  if (isAccount) {
    return (
      <>
        <Component />
        {isDeveloperPreview() && <DeveloperDashboardAccess />}
      </>
    );
  }

  if (isHome || isPlatformPage) return <Component />;

  return (
    <PageLayout pageClassName={pageClassName}>
      <Component />
    </PageLayout>
  );
}
