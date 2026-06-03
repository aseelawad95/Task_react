import UseFetch from './Hooks/UseFetch';

export default function App() {

  const {data, loading, error} = UseFetch('http://ums12.runasp.net/api/users');

    if(loading) return <div>Loading .....</div>
   if(error) return <div>{error}</div>
   
  return (
    <>
    <section>
      <div>
        <h1>Users List</h1>
        <ul>
          {data.users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> - {user.email}
            </li>
          ))}
        </ul>
      </div>
    </section>
    </>
  )
}
