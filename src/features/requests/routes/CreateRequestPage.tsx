export function CreateRequestPage() {
  return (
    <section>
      <h1>Create Access Request</h1>
      <p>Request access to an enterprise application.</p>

      <form className="form-card">
        <label htmlFor="application">Application</label>
        <input id="application" name="application" placeholder="Example: AWS" />

        <label htmlFor="role">Role</label>
        <input id="role" name="role" placeholder="Example: Admin" />

        <label htmlFor="justification">Justification</label>
        <textarea
          id="justification"
          name="justification"
          placeholder="Why do you need this access?"
        />

        <button type="button">Submit Request</button>
      </form>
    </section>
  );
}