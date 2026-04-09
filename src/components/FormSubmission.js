import React, {useRef, useState} from 'react';
import '../App.css';

function FormSubmission() {
    const nameRef = useRef();
    const emailRef = useRef();

    const [error, setError] = useState("");

    const [textCount, setTextCount] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const name = nameRef.current.value;
        const email = emailRef.current.value;

        if(!name || !email) {
            setError("All fields are required");
            return;
        }

        if(!email.includes("@")) {
            setError("Invalid email format");
            return;
        }

        setError("");

        alert(`Submitted \n Name: ${name} \n Email: ${email} \n Length of Name is: ${name.length}`);
    }

    return (
        <div className='App'>
            <h1>Form Submission (UseRef)</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <input type="text" placeholder="Enter Name" ref={nameRef} />
                </div>
                <div>
                    <input type="text" placeholder="Enter Email" ref={emailRef} />
                </div>

                {error && <p className='error'>{error}</p>}

                <button type="submit">Submit</button>
            </form>
        </div>
    )
}

export default FormSubmission
