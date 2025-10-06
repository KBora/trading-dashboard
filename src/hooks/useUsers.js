import { useState, useEffect } from 'react';

// custom hook
export default function useUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async() => {
            try {
                const response = await fetch ('https://jsonplaceholder.typicode.com/users');
                const data = await response.json();
                setUsers(data);
            } catch(err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchUsers();
    }, [])

    return { users, loading, error }
}
