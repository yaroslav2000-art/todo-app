import { useState } from "react";

function UserSearch({ users }) {
  const [name, setName] = useState("");
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(name.toLowerCase()),
  );

  return (
    <div>
      <h3>Showing {filteredUsers.length} users</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {filteredUsers.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul>
          {filteredUsers.map((user) => (
            <li key={user.id}>{user.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default UserSearch;
