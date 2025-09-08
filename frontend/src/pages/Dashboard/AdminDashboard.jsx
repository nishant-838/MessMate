import { useState } from "react";

export default function AdminDashboard() {
  const [users, setUsers] = useState([
    { id: 1, name: "Nishant", role: "student" },
    { id: 2, name: "Ravi", role: "caterer" },
  ]);

  const handleRoleChange = (id, newRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: newRole } : u))
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-blue-700 to-indigo-900 text-white p-6">
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md p-10 rounded-3xl shadow-2xl">
        <h2 className="text-3xl font-bold text-center mb-6">Admin Dashboard</h2>

        <table className="w-full border border-white/20 rounded-lg">
          <thead>
            <tr className="bg-white/20">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-white/20">
                <td className="p-3">{u.name}</td>
                <td className="p-3 capitalize">{u.role}</td>
                <td className="p-3">
                  <select
                    value={u.role}
                    onChange={(e) => handleRoleChange(u.id, e.target.value)}
                    className="p-2 rounded-lg text-black"
                  >
                    <option value="student">Student</option>
                    <option value="caterer">Caterer</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
