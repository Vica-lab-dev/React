import Products from './Components/Products'
import { useState } from 'react'

function clickOnButton() {
    console.log("clicked");
}

function App() {

    let [name, setName] = useState("Hello World!");

    function changeName(e) {
        setName(e.target.value);
    }

    return (
      <>
          <Products tax="20"/>

          <button onClick={ clickOnButton }>{ name }</button>

          <h3>My name is { name }</h3>

          <input type="text" onInput={ changeName } />
      </>
  );
}

export default App;
