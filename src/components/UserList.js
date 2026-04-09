import React, { useEffect, useState } from 'react'
import '../App.css';

function UserList() {
    const users = ['Alice', 'John', 'Micheal', 'David', , "Bob", "Charlie"];

    const [search, setSearch] = useState("");
    const [filtered, setFiltered] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            const res = users.filter(user =>
                user.toLowerCase().includes(search.toLowerCase())
            );
            setFiltered(res);

            return () => clearTimeout(timer);
        }, 1000)
    }, [search])

  return (
    <div className="App">
        
        <h1>Users Search List</h1>
        <p>User Search</p>
        <input type="text" placeholder='Search User' value = {search} onChange = {(e) => setSearch(e.target.value)} />
        <ul>
        {filtered && filtered.map((user, index) => 
            <li key = {index}>{user}</li>
        )}
        </ul>
        
    </div>
  )
}

export default UserList
