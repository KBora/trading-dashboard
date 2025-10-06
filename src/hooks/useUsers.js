import { useState, useEffect } from 'react';

// custom hook
export default function useUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => {
                setUsers(data);
            })
            .catch(err => {
                setError(err.message);
            })
            .finally( () => setLoading(false)
            )
    }, [])

    return { users, loading, error }
}
