import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <main className="platform-not-found">
      <p>404 · PAGE NOT FOUND</p>
      <h1>We could not find that page.</h1>
      <p>Choose a workspace to continue in the Future Tribes platform.</p>
      <nav aria-label="Open a workspace">
        <Link to="/dashboard/freelancer">Freelancer</Link>
        <Link to="/dashboard/hirer">Hirer</Link>
        <Link to="/dashboard/investor">Investor</Link>
        <Link to="/opportunities">Find available work</Link>
      </nav>
    </main>
  );
}
