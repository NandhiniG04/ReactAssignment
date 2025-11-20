export default function UserGrid({ users }) {
  return (
    <div className="grid-container">
      {users.map((user) => (
        <div className="card" key={user.id}>
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>City: {user.city}</p>
        </div>
      ))}
    </div>
  );
}
