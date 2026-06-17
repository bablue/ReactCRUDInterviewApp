import { Link } from "react-router";

export function RequestsPage() {
  return (
    <section>
      <h1>Access Requests</h1>
      <p>View and manage access requests.</p>

      <ul>
        <li>
          <Link to="/requests/REQ-1001">REQ-1001 - AWS Admin Access</Link>
        </li>
        <li>
          <Link to="/requests/REQ-1002">REQ-1002 - GitHub Repo Access</Link>
        </li>
      </ul>
    </section>
  );
}