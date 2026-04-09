import React, { useState } from 'react';
import '../App.css';

function Accordion() {
    const [open, setOpen] = useState("");

    const data = [
        {id: 1, question: "What is React?", answer: "React is a JavaScript library used to build user interfaces, mainly for single page application.It is allow us to create reusable UI components and manage the UI state efficiently. "},
        {id: 2, question: "What is Hooks?", answer: "Hooks is a special function allow the functional component to use state and life cycle features"}
    ]
    return (
        <div className='App'>
            <h1>Accordion (FAQ Toggle)</h1>

            <div>
                {data.map(item => 
                    <div key={item.id}>
                        <h3 onClick={() => setOpen(open === item.id ? null : item.id)}>
                            {item.question}
                        </h3>

                        {open === item.id && <p>{item.answer}</p>}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Accordion
