import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setUsers(data);
    };

    fetchData();
  }, []);

  return (
    <div>
      <h1>Users</h1>

      {users.map(({ id, name, website }) => (
        <div key={id}>
          <h3>{name}</h3>
          <a href={`https://${website}`} target="_blank">
            {website}
          </a>
        </div>
      ))}
    </div>
  );
}

export default App;