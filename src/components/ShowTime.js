import React, { useEffect, useState } from 'react';
import '../App.css';

function ShowTime() {

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000); // 1 sec
        
        return () => clearInterval(timer);
    });

    return (
        <div className='App'>
            <h1>Show Current Time (Live Clock)</h1>

            <h2>{time.toLocaleTimeString()}</h2>
        </div>
    )
}

export default ShowTime
