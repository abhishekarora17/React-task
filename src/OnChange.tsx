import { useState } from "react";
function OnChange(){
    const [inputValue, setInputValue] = useState("");
    function handleChange(event) {
        setInputValue(event.target.value);
    }
    return (
        <div>
            <h1>OnChange Component</h1>
            <input type="text" name="name" onChange={handleChange} />

            <p>Current Input Value: {inputValue}</p>
            <p>Type something in the input box above to see the value change.</p>
            <p>Note: This component demonstrates the use of the onChange event handler in React.</p>
        </div>
    );
}
export default OnChange;