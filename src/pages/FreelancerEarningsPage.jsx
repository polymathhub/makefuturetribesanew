import { Link } from "react-router-dom";
import PlatformShell, { PlatformIcon as Icon } from "../components/PlatformShell.jsx";

export default function FreelancerEarningsPage() {
  return (
    <PlatformShell
      roleKey="freelancer"
      role="Freelancer"
      pageTitle="Earnings & payouts"
      description="A dedicated place for payment activity when account services are connected."
      activeNav="earnings"
    >
      <main className="dashboard-content freelancer-earnings-content">
        <section className="freelancer-earnings-card">
          <span className="freelancer-earnings-icon" aria-hidden="true"><Icon name="currency" /></span>
          <p className="freelancer-card-eyebrow">PAYMENT SERVICES NOT CONNECTED</p>
          <h2>Your earnings will appear here.</h2>
          <p>There is no live payment or payout data in this preview. Once payment services are available, this page can show completed project payments and payout activity.</p>
          <div className="freelancer-earnings-actions">
            <Link className="freelancer-overview-primary" to="/opportunities">Explore work</Link>
            <Link to="/freelancer/proposals">Review proposal activity</Link>
          </div>
        </section>
      </main>
    </PlatformShell>
  );
}
