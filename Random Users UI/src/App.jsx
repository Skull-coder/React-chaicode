import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function fetchUsers() {
      const response = await fetch('https://api.freeapi.app/api/v1/public/randomusers');
      const data = await response.json();
      setUsers(data.data.data);
    }

    fetchUsers();
  }, []);

  return (
    <div id="container">
      {users.map((user, index) => (
        <div id="box" key={index}>
          <h2>{user.name.title} {user.name.first} {user.name.last}</h2>
          <p>Gender: {user.gender}</p>
        </div>
      ))}
    </div>
  );
}

export default App;