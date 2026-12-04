import { Component, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import pageRoutes from "./routes.js";
import PageRoute from "./components/PageRoute.jsx";
import usePageInteractions from "./hooks/usePageInteractions.js";
import "./styles/home.css";
import "./styles/shared.css";
import "./styles/workflow.css";
import "./styles/expertise.css";
import "./styles/account.css";
import "./styles/dashboard.css";
import "./styles/opportunities.css";
import "./styles/platform-pages.css";
import "./styles/freelancer-overview.css";

const NotFoundPage = lazy(() => import("./pages/NotFoundPage.jsx"));

class RouteErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("A page failed to load.", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="page-error" role="alert">
          <p className="page-error__eyebrow">Page unavailable</p>
          <h1>We could not load this page.</h1>
          <p>Please check your connection and try again.</p>
          <div className="page-error__actions">
            <button type="button" onClick={() => window.location.reload()}>
              Reload page
            </button>
            <a href="/dashboard/freelancer">Open freelancer workspace</a>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}

function PageLoading() {
  return (
    <main className="page-loading" role="status" aria-live="polite">
      <span className="page-loading__spinner" aria-hidden="true" />
      <span>Loading page…</span>
    </main>
  );
}

function RoutedPage({ route }) {
  const { pathname } = useLocation();
  const Component = route.Component;
  const normalizedPathname = pathname.replace(/\.html$/, "");
  usePageInteractions(normalizedPathname);
  return <PageRoute component={Component} pathname={normalizedPathname} />;
}

function App() {
  const routes = pageRoutes.flatMap((route) => route.path === "/"
    ? [route]
    : [route, { ...route, path: `${route.path}.html` }]);

  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <RouteErrorBoundary>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            {routes.map((route) => (
              <Route
                key={route.path}
                path={route.path}
                element={<RoutedPage route={route} />}
              />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </RouteErrorBoundary>
    </BrowserRouter>
  );
}

createRoot(document.getElementById("root")).render(
  <App />,
);
