import React, { useState } from 'react';
import '../App.css';

function ToggleTheme() {
    const [dark, setDark] = useState(false);
    return (
        <div className="App" style={{background: dark ? "#333" : "#fff", color: dark ? "#fff" : "#333", height:"100vh", padding: "20px"}}>
            <h1>Toggle Theme - Dark / Light</h1>
            <p>{dark ? "Dark" : "Light"} Theme</p>
            <button onClick={() => setDark(!dark)}>Switch to {dark ? "Light" : "Dark"}</button>
        </div>
    )
}

export default ToggleTheme
