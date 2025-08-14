import React, {useState} from "react"

const Xcounter = ()=> {
    const [count, setCount] = useState(0);

    return(
        <div style={{padding : "10px", background: "white", width: "250px", margin: "auto"}}>
            <h1>Counter App</h1>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count +1)}>Increment</button>
            <button onClick={() => setCount(count -1)}>Decrement</button>
        </div>
    )
}

export default Xcounter;