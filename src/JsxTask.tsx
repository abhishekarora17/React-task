function JsxTask() {
    return (
        <>
        <img src="https://picsum.photos/200/300" alt="" />
        <ul>
            <li>Apple</li>
            <li>Mango</li>
            <li>Banana</li>
        </ul>
        <button onClick={giveAlert}>Click me </button>
        </>
    )

}

function giveAlert() {
    alert("Hello, World!");
}

export default JsxTask;