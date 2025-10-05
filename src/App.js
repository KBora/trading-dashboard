import { useState, useEffect } from 'react';

// custom hook
export function useUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .finally(
                setLoading(false)
            )
            .then(response => response.json())
            .then(data => {
                setUsers(data);
            })
            .catch(err => {
                setError(err.message);
            })
    }, [])

    return { users, loading, error }
}


export default function App() {
    // const
    const { users, loading, error }  = useUsers();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    // Pass data down as props
    return <UserTable users={users} />;
}

export function UserTable({users}) {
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