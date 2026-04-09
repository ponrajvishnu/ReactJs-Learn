import React, {useState, useEffect} from "react";
import '../App.css';

function Lists() {
    const style = {
    nextContent: {
      textAlign: "start"
    },
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.5)", // dark background
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    },
    modal: {
      background: "#fff",
      padding: "20px",
      borderRadius: "8px",
      width: "300px",
      textAlign: "center"
    }
  }

  // Counter
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  // User search
  const users = ["Ramesh", "Suresh", "Dinesh", "Kumar", "Raja", "Babu", "James", "Sheik"]
  const [search, setSearch] = useState("");
  
  // Toggle - Text / Password
  const [show, setShow] = useState(false)

  // Fetch User Details
  const [userInfo, setUserInfo] = useState("");

  // Modal
  const [showModal, setShowModal] = useState(false);

  // Debounce Process
  const usersData = ["Alice", "Bob", "Charlie", "David", "Eve"];
  const [userSearch, setUserSearch] = useState("")
  const [filter, setFilter] = useState("")
  
  useEffect(() => {
    const timer = setTimeout(() => {
      const result = usersData.filter(user => 
        user.toLowerCase().includes(userSearch.toLowerCase())
      );
      setFilter(result)
    }, 500)

    return () => clearTimeout(timer)
  }, [userSearch]);

  useEffect(() => {
    const timer = setTimeout(() => {
      console.log("Search:", search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    const fetchData = async() => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const result = await res.json();
        setUserInfo(result)
      } catch(err) {
        setLoading(false)
        setError(err)
      }
    }

    // Promise Way
    // function fetchData() {
    //   fetch("https://jsonplaceholder.typicode.com/users")
    //   .then(res => res.json())
    //   .then(data => setUserInfo(data))
    // }

    fetchData();
  });

  // Counter
  async function incrementCount() {
    try{
      setLoading(true);
      setError(null);

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Simulate error (optional)
      if (count === 2) {
        throw new Error("Something went wrong!");
      }

      setCount(prev => prev + 1);
    } catch(err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // User search
  const filteredUser = users.filter(user =>
    user.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <div className="App">
      <h1>My Learning Purpose</h1>
      <p>Counter: {count}</p>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      <button className="incrementBtn" onClick={incrementCount}>{loading ? "Processing..." : "Increment"}</button>

      <div className="next-content">
        <p>User Search</p> 
        <input type="text" placeholder='Search User...' value={search} onChange={(e) => setSearch(e.target.value)} />
        <h3>Users List</h3>
        <ul>
          {filteredUser.map((user, index) =>
            <li key = {index}>{user}</li>
          )}
        </ul>
      </div>

      <div className= 'modal-content'>
        <button onClick={() => setShowModal(true)}>Modal</button>
          {showModal && (
            <div onClick={() => setShowModal(false)} style={style.overlay}>
              <div onClick={(e) => e.stopPropagation()} style={style.modal}>
                <h2>My Modal</h2>
                <p>This is popup modal</p>

                <button onClick={()=> setShowModal(false)}>Close</button>
              </div>
            </div>
          )}
      </div>

      <div className='toggle-section'>
          <input type = {show ? "text" : "password"}  />
          <button onClick = {() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
      </div>

      <div>
          <h2>Fetched User Details</h2>
          <ul>
            {userInfo && userInfo.map((user, index) => 
              <li key = {user.id}>{user.name}</li>
            )}
          </ul>
      </div>

      <div>
            <h3>Dobounce Process - Users List</h3>
            <input type = "text" placeholder='Search User...' value={userSearch} onChange = {(e) => setUserSearch(e.target.value)} />
            <ul>
              {filter && filter.map((user, index) =>
                <li key = {index}>{user}</li>
              )}
            </ul>
      </div>

    </div>
  )
}

export default Lists;