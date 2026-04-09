import React, { useState } from 'react';
import "../App.css";

function ButtonDisable() {
    const [disabled, setDisabled] = useState(false);

    return (
        <div className="App">
            <h1>Disable Button After Click</h1>

            <div>
                <button type="submit" onClick = {() => setDisabled(!disabled)} disabled={disabled}>Click Me!</button>
            </div> 
        </div>
    )
}

export default ButtonDisable
