
import { useState } from 'react';

export default function UserTable({users}) {
    const [nameFilter, setNameFilter] = useState('');
    const filteredUsers = users.filter( user =>
        user.name.toLowerCase().includes( nameFilter.toLowerCase())
    );

    return (
        <div className="table-container">
        <table className="data-table">
            <thead>
            <tr>
                <th>ID</th>
                <th>Name
                    <input 
                        value={nameFilter}
                        type="text"
                        onChange={(e) => setNameFilter(e.target.value)}
                    />
                </th>
                <th>Username</th>
                <th>Email</th>
                <th>Phone</th>
            </tr>
            </thead>
            <tbody>
            {filteredUsers.map((user) => (
                <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                </tr>
            ))}
            </tbody>
        </table>
        </div>
    )
}