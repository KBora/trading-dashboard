import useUsers from './hooks/useUsers';
import UserTable from './components/UserTable'


export default function App() {
    // const
    const { users, loading, error } = useUsers();

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;

    // Pass data down as props
    return <UserTable users={users} />;
}

