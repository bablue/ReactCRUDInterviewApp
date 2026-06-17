import { useParams } from "react-router";

export function RequestDetailsPage() {
  const { requestId } = useParams();

  return (
    <section>
      <h1>Request Details</h1>
      <p>Request ID: {requestId}</p>

      <article className="details-card">
        <h2>AWS Admin Access</h2>
        <p>Status: Pending</p>
        <p>Requested by: Bhaskar Mitra</p>
        <p>Business justification: Need access for cloud support activity.</p>
      </article>
    </section>
  );
}