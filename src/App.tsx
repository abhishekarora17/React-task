import { createElement } from 'react';
import JsxTask from './JsxTask';
import UseStateHook from './hooks/UseState';
import Student from './Student';
import User from './User';
import OnChange from './OnChange';
function App() {
  let  userObject = {
    name: "Abhisek",
    age: 25
  };
    return (
      <>
        <h1>Hey , how are uh ? :)</h1>
        <Hi />
        {createElement("div", {id:"hi"}, createElement("h1", {class: "hi"}, "This is a div created with createElement"))}
        <JsxTask />
        <UseStateHook />
        <Student name="John Doe" />
        <User user={userObject} />
        <OnChange />
      </>
    );
}

function Hi(){
  return (
      <>
        <h1>Hello, World!</h1>
      </>
  )
}

export default App;
