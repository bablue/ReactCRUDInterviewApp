export function AdminUsersPage() {
  return (
    <section>
      <h1>Admin Users</h1>
      <p>Only admin users should access this page.</p>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Bhaskar Mitra</td>
            <td>bhaskar@example.com</td>
            <td>ADMIN</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}