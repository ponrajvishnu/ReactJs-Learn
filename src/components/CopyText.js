import React from 'react';
import "../App.css";

function CopyText() {
    const text = "Hello World!";

    const handleCopy = () => {
        navigator.clipboard.writeText(text);
        alert("Copied");
    }

    return (
        <div className='App'>
            <h1>Copy to Clipboard</h1>
            <p>{text}</p>
            <br /><br />
            <button onClick={handleCopy}>Copy</button>
        </div>
    )
}

export default CopyText
