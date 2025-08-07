import { useState } from "react";

function UseStateFn() {
    const [fruit, setFruit] = useState("apple");
    const [count, setCount] = useState(0);
    const changeFruit = () => {
        setFruit("banana");
    }

    return (
        <>
            <p>==========================================================</p>
            <h1>UseState Hook Example</h1>
            <h2>Fruit : {fruit}</h2>
            <button onClick={changeFruit}>Change Fruit name</button>
            <br />
            <h1>Count : {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={() => setCount(count - 1)}>Decrement</button>
            <button onClick={() => setCount(0)}>Reset</button>
        </>
    );
}

export default UseStateFn;