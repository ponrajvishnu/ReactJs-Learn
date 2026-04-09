import { useState, useEffect } from "react";
import "../App.css";

export default function Demo() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(null);

  console.log("render:", count);

  useEffect(() => {
    console.log("effect:", count);

    const id = setTimeout(() => {
      console.log("timeout:", count);
      setCount(count + 1);
    }, 1000);

    return () => {
      clearTimeout(id);
      console.log("cleanup:", count);
    };
  }, [count]);

  const handleClick = () => {
    setCount(count + 1);
    setCount(count + 1);
    console.log("click:", count);
  };

  const fetchData = async () => {
    const res = await Promise.resolve(count);
    setData(res);
  };

  return (
    <div className="App">
      <button onClick={handleClick}>Increment</button>
      <button onClick={fetchData}>Fetch</button>
      <p>{count}</p>
      <p>{data}</p>
    </div>
  );
}

{/* <button onClick​={handleClick}>Increment</button>
      <button onClick​={fetchData}>Fetch</button>
      <p>{count}</p>
      <p>{data}</p> */}