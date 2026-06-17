export function DashboardPage() {
  return (
    <section>
      <h1>Dashboard</h1>
      <p>Welcome to AccessFlow Enterprise Portal.</p>

      <div className="dashboard-grid">
        <article className="summary-card">
          <h2>Total Requests</h2>
          <p>24</p>
        </article>

        <article className="summary-card">
          <h2>Pending</h2>
          <p>8</p>
        </article>

        <article className="summary-card">
          <h2>Approved</h2>
          <p>12</p>
        </article>

        <article className="summary-card">
          <h2>Rejected</h2>
          <p>4</p>
        </article>
      </div>
    </section>
  );
}
