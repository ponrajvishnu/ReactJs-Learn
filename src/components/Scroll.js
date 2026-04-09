import React, { useEffect, useRef, useState } from 'react';
import '../App.css';

function Scroll() {
    const lastCall = useRef(0);

    const [counter, setCounter] = useState(0)

    const handleScroll = () => {
        const now = Date.now();

        // 👇 throttle logic (1000ms)
        if (now - lastCall.current >= 1000) { // Has 1 second passed since the last execution?
            console.log("Scroll event triggered");
            setCounter(counter => counter + 1)
            lastCall.current = now;
        }
    }
    
    useEffect(() => {
        window.addEventListener("scroll", handleScroll)

        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <div className='App'>
            <h1>Throttling Scroll Process</h1>
            <div style={{ height: "2000px" }}>
                <h2>Scroll Down 🚀</h2> {counter}
            </div>
        </div>
    )
}

export default Scroll
